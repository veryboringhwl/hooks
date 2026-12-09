import { DAEMON_HTTP_TIMEOUT_MS, DAEMON_HTTP_URL, DAEMON_RENDERER_HEADERS } from "../env.js";
import { updateHealth } from "../health.js";
import { fetchText } from "./fetch.js";
import { reportError } from "./report.js";
import { yieldToMain } from "./scheduler.js";
import { recordSource } from "./timings.js";
import { getTransforms } from "./transform.js";

const MIME_TYPES: Record<string, string> = {
  ".js": "application/javascript",
  ".mjs": "application/javascript",
  ".css": "text/css"
};

const sources = new Map<string, SourceFile>();

function matches(glob: RegExp, path: string): boolean {
  glob.lastIndex = 0;
  return glob.test(path);
}

function fingerprint(input: string): string {
  let hash = 0x811c9dc5;
  const step = Math.max(1, Math.floor(input.length / 64));

  for (let index = 0; index < input.length; index += step) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }

  return (hash >>> 0).toString(16).padStart(8, "0");
}

interface DaemonSource {
  body: string | null;
  daemonMs: number | null;
  url: string;
}

interface SourceTiming {
  start: number;
  queue: number;
  network: number;
  wait: number;
  daemon: number | null;
  detailed: boolean;
}

function parseClassmapTiming(value: string | null): number | null {
  if (value === null) {
    return null;
  }

  const match = /(?:^|,)\s*classmap;dur=([0-9.]+)/.exec(value);
  if (!match?.[1]) {
    return null;
  }

  const duration = Number.parseFloat(match[1]);
  return Number.isFinite(duration) ? duration : null;
}

function sourceTiming(
  url: string,
  startedAt: number,
  fetchedAt: number,
  daemonMs: number | null
): SourceTiming {
  const entries = performance.getEntriesByName(url, "resource") as PerformanceResourceTiming[];
  const entry = entries.filter((candidate) => candidate.startTime >= startedAt - 1).at(-1);
  const detailed = entry !== undefined && entry.requestStart > 0 && entry.responseEnd > 0;
  const requestStart = detailed ? entry.requestStart : startedAt;
  const responseEnd = detailed ? entry.responseEnd : fetchedAt;

  return {
    start: requestStart,
    queue: Math.max(0, requestStart - startedAt),
    network: Math.max(0, responseEnd - requestStart),
    wait: Math.max(0, fetchedAt - responseEnd),
    daemon: daemonMs,
    detailed
  };
}

export class SourceFile {
  #url: string | null = null;
  #pending: Promise<string> | null = null;
  #disposed = false;

  private constructor(private readonly path: string) {}

  public static from(path: string): SourceFile {
    let source = sources.get(path);
    if (!source) {
      source = new SourceFile(path);
      sources.set(path, source);
    }
    return source;
  }

  public static invalidate(path?: string): void {
    const targets = path === undefined ? [...sources.values()] : [sources.get(path)];
    for (const source of targets) {
      if (!source) {
        continue;
      }

      source.#dispose();
      sources.delete(source.path);
    }
  }

  #dispose(): void {
    this.#disposed = true;
    if (this.#url?.startsWith("blob:")) {
      URL.revokeObjectURL(this.#url);
    }
    this.#url = null;
    this.#pending = null;
  }

  public getUrl(): Promise<string> {
    this.#pending ??= this.#resolve().catch((error: unknown) => {
      this.#pending = null;
      throw error;
    });
    return this.#pending;
  }

  async #resolve(): Promise<string> {
    if (this.#disposed) {
      return this.path;
    }

    if (this.#url) {
      return this.#url;
    }

    const transforms = getTransforms()
      .filter(({ glob }) => matches(glob, this.path))
      .sort(
        (left, right) =>
          (right.priority ?? 0) - (left.priority ?? 0) || left.name.localeCompare(right.name)
      );

    const startedAt = performance.now();
    const daemon = await fetchDaemonSource(this.path);
    const fetchedAt = performance.now();
    const timing = sourceTiming(daemon.url, startedAt, fetchedAt, daemon.daemonMs);
    const daemonSource = daemon.body;

    if (this.#disposed) {
      return this.path;
    }

    if (daemonSource === null && transforms.length === 0) {
      this.#url = this.path;
      recordSource({
        path: this.path,
        start: timing.start,
        queue: timing.queue,
        network: timing.network,
        wait: timing.wait,
        daemon: timing.daemon,
        patch: 0,
        blob: 0,
        total: fetchedAt - timing.start,
        bytes: 0,
        transformed: false,
        detailed: timing.detailed,
        patches: []
      });
      return this.#url;
    }

    let content = daemonSource ?? (await fetchText(this.path));
    const original = content;
    const patchTimings: { name: string; ms: number; changed: boolean; ok: boolean }[] = [];

    for (const [index, patch] of transforms.entries()) {
      const previous = content;
      const healthId = `transform:${patch.name}`;
      const patchStarted = performance.now();

      try {
        content = patch.transform(content, this.path);
      } catch (error) {
        const patchMs = performance.now() - patchStarted;
        patchTimings.push({ name: patch.name, ms: patchMs, changed: false, ok: false });
        updateHealth(healthId, {
          kind: "transform",
          name: patch.name,
          matches: 1,
          errors: 1,
          status: "error",
          lastError: error
        });
        reportError(`transform '${patch.name}' on ${this.path}`, error, `transform:${patch.name}`);

        if (patch.required) {
          throw new Error(`Required transform '${patch.name}' failed on ${this.path}`, {
            cause: error
          });
        }

        content = previous;
        continue;
      }

      const patchMs = performance.now() - patchStarted;

      if (content === previous) {
        patchTimings.push({ name: patch.name, ms: patchMs, changed: false, ok: true });
        updateHealth(healthId, {
          kind: "transform",
          name: patch.name,
          matches: 1,
          errors: patch.required ? 1 : 0,
          status: patch.required ? "error" : "warn",
          detail: `no effect on ${this.path}`
        });

        if (patch.required) {
          throw new Error(`Required transform '${patch.name}' had no effect on ${this.path}`);
        }

        continue;
      }

      patchTimings.push({ name: patch.name, ms: patchMs, changed: true, ok: true });
      updateHealth(healthId, {
        kind: "transform",
        name: patch.name,
        matches: 1,
        changes: 1,
        status: "ok",
        detail: this.path
      });

      if (index + 1 < transforms.length) {
        await yieldToMain();
      }
    }

    const patchedAt = performance.now();
    const transformed = content !== original;

    updateHealth(`source:${this.path}`, {
      kind: "capture",
      name: this.path,
      matches: 1,
      changes: transformed ? 1 : 0,
      status: transformed ? "ok" : "warn",
      detail: `bytes=${content.length} sample=${fingerprint(content)}`
    });

    const extension = this.path.slice(this.path.lastIndexOf("."));
    const mimeType = MIME_TYPES[extension];
    if (!mimeType) {
      this.#url = this.path;
      return this.#url;
    }

    const withSourceUrl =
      extension === ".css"
        ? content
        : `${content}\n//# sourceURL=${new URL(this.path, location.origin).href}`;

    if (this.#disposed) {
      return this.path;
    }

    const blob = new Blob([withSourceUrl], { type: mimeType });
    this.#url = URL.createObjectURL(blob);
    const finishedAt = performance.now();
    const detail = {
      path: this.path,
      start: timing.start,
      queue: timing.queue,
      network: timing.network,
      wait: timing.wait,
      daemon: timing.daemon,
      patch: patchedAt - fetchedAt,
      blob: finishedAt - patchedAt,
      total: finishedAt - timing.start,
      bytes: content.length,
      transformed,
      detailed: timing.detailed,
      patches: patchTimings
    };

    recordSource(detail);
    return this.#url;
  }
}

function daemonPath(path: string): string {
  try {
    return new URL(path, location.origin).pathname;
  } catch {
    return path;
  }
}

async function fetchDaemonSource(path: string): Promise<DaemonSource> {
  const url = `${DAEMON_HTTP_URL}/client/source?path=${encodeURIComponent(daemonPath(path))}`;

  try {
    const response = await fetch(url, {
      cache: "no-store",
      headers: DAEMON_RENDERER_HEADERS,
      signal: AbortSignal.timeout(DAEMON_HTTP_TIMEOUT_MS)
    });
    if (!response.ok) {
      updateHealth(`classmap:${path}`, {
        kind: "capture",
        name: path,
        matches: 1,
        errors: 1,
        status: "warn",
        detail: `daemon source HTTP ${response.status}`
      });
      return { body: null, daemonMs: null, url };
    }

    const key = response.headers.get("x-spicetify-classmap-key") ?? "unknown";
    const exact = response.headers.get("x-spicetify-classmap-exact") ?? "unknown";
    const serverTiming = response.headers.get("server-timing");
    const daemonMs = parseClassmapTiming(serverTiming);
    updateHealth(`classmap:${path}`, {
      kind: "capture",
      name: path,
      matches: 1,
      changes: 1,
      status: "ok",
      detail: `classmap=${key} exact=${exact} ${serverTiming ?? "timing=unknown"}`
    });
    return { body: await response.text(), daemonMs, url };
  } catch (error) {
    updateHealth(`classmap:${path}`, {
      kind: "capture",
      name: path,
      matches: 1,
      errors: 1,
      status: "warn",
      detail: error instanceof Error ? error.message : String(error)
    });
    return { body: null, daemonMs: null, url };
  }
}

export function resolveSource(path: string): Promise<string> {
  return SourceFile.from(path).getUrl();
}

export async function resolveChunkSource(path: string): Promise<string> {
  try {
    return await resolveSource(path);
  } catch (error) {
    reportError(`chunk transform '${path}'`, error, `source:${path}`);
    return path;
  }
}
