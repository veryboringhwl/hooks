import { reportError } from "./report.js";

export type ScopePhase = "patch" | "load" | "disposed";

export class ModuleScope {
  readonly id: string;
  readonly signal: AbortSignal;

  #controller = new AbortController();
  #stack = new AsyncDisposableStack();
  #disposed = false;
  #phase: ScopePhase = "patch";
  #disposers = new Set<() => void>();
  #factoryPatches = new Map<string, () => void>();

  constructor(id: string) {
    this.id = id;
    this.signal = this.#controller.signal;
  }

  get disposed(): boolean {
    return this.#disposed;
  }

  get phase(): ScopePhase {
    return this.#phase;
  }

  get hasFactoryPatches(): boolean {
    return this.#factoryPatches.size > 0;
  }

  assertPatchPhase(operation: string): void {
    if (this.#phase === "disposed") {
      throw new Error(`[scope:${this.id}] ${operation} ran after the module unloaded`);
    }

    if (this.#phase !== "patch") {
      throw new Error(
        `[scope:${this.id}] ${operation} must be registered from patches() or preload(), not load()`
      );
    }
  }

  beginLoad(): void {
    if (this.#phase === "disposed") {
      throw new Error(`[scope:${this.id}] cannot load after disposal`);
    }

    this.#phase = "load";
  }

  markFactoryPatch(id: string): () => void {
    this.assertPatchPhase(`factory patch '${id}'`);
    const release = () => {
      if (this.#factoryPatches.get(id) === release) {
        this.#factoryPatches.delete(id);
      }
    };

    this.#factoryPatches.set(id, release);
    return release;
  }

  defer(dispose: () => void | PromiseLike<void>): void {
    if (this.#disposed) {
      throw new Error(`[scope:${this.id}] cannot register cleanup after disposal`);
    }

    this.#stack.defer(dispose);
  }

  onDispose(dispose: () => void): void {
    if (this.#disposed) {
      throw new Error(`[scope:${this.id}] cannot register a disposer after disposal`);
    }

    this.#disposers.add(dispose);
  }

  assertActive(operation: string): void {
    if (this.#disposed) {
      throw new Error(`[scope:${this.id}] ${operation} ran after the module unloaded`);
    }
  }

  async dispose(reason: string = "module unloaded"): Promise<void> {
    if (this.#disposed) {
      return;
    }

    this.#disposed = true;
    this.#phase = "disposed";
    this.#factoryPatches.clear();
    this.#controller.abort(new ScopeAbortError(this.id, reason));

    for (const dispose of this.#disposers) {
      try {
        dispose();
      } catch (error) {
        reportError(`disposing scope '${this.id}'`, error, `scope:${this.id}`);
      }
    }
    this.#disposers.clear();

    try {
      await this.#stack.disposeAsync();
    } catch (error) {
      reportError(`disposing scope '${this.id}'`, error, `scope:${this.id}`);
    }
  }
}

export class ScopeAbortError extends Error {
  constructor(
    readonly scopeId: string,
    reason: string
  ) {
    super(`[scope:${scopeId}] ${reason}`);
    this.name = "ScopeAbortError";
  }
}

export const SYSTEM_SCOPE = new ModuleScope("system");
