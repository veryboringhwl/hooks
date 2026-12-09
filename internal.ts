export const BRIDGE_VERSION = 2;

export interface InternalBridge {
  __bridgeVersion: number;
  __hooksVersion: string;
  __spotifyBuild: string;
  __applyTransforms?: ((path: string) => Promise<string>) | undefined;
  __applyChunkTransforms?: ((path: string) => Promise<string>) | undefined;
  __interceptNavigationUri?: ((uri: unknown) => boolean) | undefined;
  __webpackRequire?: unknown;
  __appReady?: Promise<unknown> | undefined;
  __diagnostics?: (() => unknown) | undefined;
  __health?: (() => unknown) | undefined;
  __timings?: (() => unknown) | undefined;
  __timingsSummary?: (() => void) | undefined;
  __testPatch?: ((draft: unknown) => unknown) | undefined;
  __reload?: ((modules: string[]) => Promise<"reloaded" | "client-reload" | "failed">) | undefined;
  [name: string]: unknown;
}

const INTERNAL = "__Internal";

export function getInternal(): InternalBridge {
  const existing = (globalThis as unknown as Record<string, InternalBridge | undefined>)[INTERNAL];

  if (existing !== undefined) {
    if (typeof existing !== "object" || existing === null) {
      throw new Error("[hooks] the internal bridge is not an object");
    }

    return existing;
  }

  const created: InternalBridge = {
    __bridgeVersion: BRIDGE_VERSION,
    __hooksVersion: "unknown",
    __spotifyBuild: "unknown"
  };

  Object.defineProperty(globalThis, INTERNAL, {
    value: created,
    configurable: true,
    enumerable: false,
    writable: false
  });

  return created;
}
