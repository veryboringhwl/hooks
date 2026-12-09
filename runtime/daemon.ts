import { RPC_URL } from "../env.js";

import type { DaemonAction } from "./actions.js";

const PROTOCOL = "spicetify:";
const REQUEST_TIMEOUT_MS = 30_000;

interface PendingRequest {
  resolve(value: boolean): void;
  reject(reason: unknown): void;
  timer: ReturnType<typeof setTimeout>;
}

class DaemonClient {
  #socket: WebSocket | null = null;
  #connecting: Promise<void> | null = null;
  #pending = new Map<string, PendingRequest>();

  public isOpen(): boolean {
    return this.#socket?.readyState === WebSocket.OPEN;
  }

  public async connect(): Promise<void> {
    if (this.isOpen()) {
      return;
    }

    this.#connecting ??= this.#open().finally(() => {
      this.#connecting = null;
    });

    return this.#connecting;
  }

  async #open(): Promise<void> {
    const socket = new WebSocket(RPC_URL);
    const opened = Promise.withResolvers<void>();

    socket.addEventListener("message", this.#onMessage);
    socket.addEventListener("close", this.#onClose);
    socket.addEventListener("open", () => opened.resolve(), { once: true });
    socket.addEventListener(
      "error",
      () => opened.reject(new Error(`Unable to reach the Spicetify daemon at ${RPC_URL}`)),
      { once: true }
    );

    try {
      await opened.promise;
      this.#socket = socket;
    } catch (error) {
      socket.close();
      throw error;
    }
  }

  public async request(
    action: DaemonAction,
    params: Record<string, string | string[]>
  ): Promise<boolean> {
    await this.connect();

    const socket = this.#socket;
    if (!socket || socket.readyState !== WebSocket.OPEN) {
      throw new Error("The Spicetify daemon is not connected");
    }

    const id = crypto.randomUUID();
    const frame = `${PROTOCOL}${id}:`;
    const { promise, resolve, reject } = Promise.withResolvers<boolean>();
    const timer = setTimeout(() => {
      this.#pending.delete(id);
      reject(new Error(`Daemon request timed out: ${action}`));
    }, REQUEST_TIMEOUT_MS);

    this.#pending.set(id, { resolve, reject, timer });

    try {
      socket.send(`${frame}${action}?${stringifyParams(params)}`);
    } catch (error) {
      clearTimeout(timer);
      this.#pending.delete(id);
      throw error;
    }

    return promise;
  }

  #onMessage = (event: MessageEvent<unknown>): void => {
    if (typeof event.data !== "string" || !event.data.startsWith(PROTOCOL)) {
      return;
    }

    const payload = event.data.slice(PROTOCOL.length);
    const separator = payload.indexOf(":");
    if (separator <= 0) {
      return;
    }

    const id = payload.slice(0, separator);
    const pending = this.#pending.get(id);
    if (!pending) {
      return;
    }

    this.#pending.delete(id);
    clearTimeout(pending.timer);
    pending.resolve(payload.slice(separator + 1) === "1");
  };

  #onClose = (): void => {
    this.#socket = null;

    for (const pending of this.#pending.values()) {
      clearTimeout(pending.timer);
      pending.reject(new Error("The Spicetify daemon connection closed"));
    }

    this.#pending.clear();
  };
}

function stringifyParams(params: Record<string, string | string[]>): string {
  const search = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    for (const entry of Array.isArray(value) ? value : [value]) {
      search.append(key, entry);
    }
  }

  return search.toString();
}

const daemon = new DaemonClient();

export function isDaemonOpen(): boolean {
  return daemon.isOpen();
}

export function sendRequest(
  action: DaemonAction,
  params: Record<string, string | string[]>
): Promise<boolean> {
  return daemon.request(action, params);
}

void daemon.connect().catch((error: unknown) => {
  console.debug("[hooks] daemon not available", error);
});
