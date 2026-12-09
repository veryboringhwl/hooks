import { getHealthEntries, updateHealth } from "./health.js";
import { reportError } from "./runtime/report.js";
import { ScopeAbortError, SYSTEM_SCOPE } from "./runtime/scope.js";
import { addSourceTransform } from "./runtime/transform.js";

import type { HealthEntry } from "./health.js";
import type { ModuleScope } from "./runtime/scope.js";

export type Disposer = () => void;

export interface PatchOptions {
  needle?: string;
  required?: boolean;
  all?: boolean;
  group?: boolean;
  priority?: number;
  prerequisite?: () => boolean;
  lazy?: boolean;
  chunk?: string;
}

export type ModuleId = keyof any;
export type Match = string | RegExp;
export type ModuleMatch = Match | { matches: ModuleMatch[]; mode: "any" | "all" };

export type FileTransform = (source: string, path: string) => string;

export interface PatchReplacement {
  match: Match;
  replace: string | ((substring: string, ...args: any[]) => string);
  optional?: boolean;
}

export type ModuleTransformResult = string | { source: string; applied: number; attempted: number };

export type ModuleTransform = (source: string, id: ModuleId) => ModuleTransformResult;

export const REPLACEMENTS: unique symbol = Symbol.for("spicetify.replacements");

export type ReplacementTransform = ModuleTransform & {
  readonly [REPLACEMENTS]?: readonly PatchReplacement[];
};
export type RuntimeFilter = (value: unknown) => boolean;
export type RuntimeApply = (value: unknown, id: ModuleId) => Disposer;

export interface ModulePatchBackend {
  module(
    match: ModuleMatch,
    name: string,
    transform: ModuleTransform,
    options: PatchOptions
  ): Disposer;
  runtime(filter: RuntimeFilter, name: string, apply: RuntimeApply): Disposer;
  canApplyPatches?(): boolean;
  invalidate?(): void;
}

export interface Patcher {
  readonly owner: string;
  readonly scope: ModuleScope;
  file(path: RegExp, name: string, transform: FileTransform, options?: PatchOptions): Disposer;
  module(
    match: ModuleMatch,
    name: string,
    transform: ModuleTransform,
    options?: PatchOptions
  ): Disposer;
  runtime(filter: RuntimeFilter, name: string, apply: RuntimeApply): Disposer;
  waitForGlobal<T>(name: string, onAssign?: (value: T) => void): Promise<T>;
  health(): readonly HealthEntry[];
  invalidate(): void;
  dispose(): void;
}

let backend: ModulePatchBackend | undefined;

export function registerModulePatchBackend(next: ModulePatchBackend): Disposer {
  if (backend) {
    throw new Error("[hooks:patch] a module patch backend is already registered");
  }

  backend = next;

  return () => {
    if (backend === next) {
      backend = undefined;
    }
  };
}

function getBackend(): ModulePatchBackend {
  if (!backend) {
    throw new Error("[hooks:patch] module and runtime patches require the std runtime");
  }

  return backend;
}

export function hasModulePatchBackend(): boolean {
  return backend !== undefined;
}

export function canApplyPatches(): boolean {
  return backend?.canApplyPatches?.() ?? true;
}

interface GlobalCapture<T> {
  promise: Promise<T>;
  dispose: Disposer;
}

interface GlobalTarget {
  parent: Record<string, any>;
  key: string;
}

function resolveGlobalTarget(path: string): GlobalTarget {
  const parts = path.split(".");

  if (parts.length === 1) {
    return { parent: globalThis as Record<string, any>, key: path };
  }

  let parent: any = globalThis;

  for (let index = 0; index < parts.length - 1; index++) {
    const part = parts[index]!;
    parent = parent?.[part];

    if (parent === null || typeof parent !== "object") {
      throw new Error(
        `[hooks:patch] cannot capture '${path}': '${parts.slice(0, index + 1).join(".")}' is not an object`
      );
    }
  }

  return { parent, key: parts.at(-1)! };
}

function captureGlobal<T>(
  name: string,
  owner: string,
  scope: ModuleScope,
  onAssign?: (value: T) => void
): GlobalCapture<T> {
  if (scope.signal.aborted) {
    return {
      promise: Promise.reject(scope.signal.reason),
      dispose() {}
    };
  }

  const { promise, resolve, reject } = Promise.withResolvers<T>();
  const { parent, key } = resolveGlobalTarget(name);
  const previous = Object.getOwnPropertyDescriptor(parent, key);
  let current = previous && "value" in previous ? (previous.value as T) : (parent[key] as T);
  let settled = false;

  const onAbort = () => {
    if (settled) {
      return;
    }

    settled = true;
    reject(
      scope.signal.reason ??
        new ScopeAbortError(scope.id, `waiting for global '${name}' was aborted`)
    );
  };

  scope.signal.addEventListener("abort", onAbort, { once: true });

  const assign = (value: T) => {
    current = value;

    if (!settled) {
      settled = true;
      scope.signal.removeEventListener("abort", onAbort);
      updateHealth(`readiness:${name}`, {
        kind: "readiness",
        name: `${owner}/${name}`,
        status: "ok",
        matches: 1,
        changes: 1
      });
    }

    try {
      onAssign?.(value);
    } catch (error) {
      reportError(`${owner} global assignment hook`, error, `global:${name}`);
    }

    resolve(value);
  };

  Object.defineProperty(parent, key, {
    configurable: true,
    get: () => current,
    set: assign
  });

  if (current !== undefined) {
    assign(current);
  }

  return {
    promise,
    dispose() {
      scope.signal.removeEventListener("abort", onAbort);
      if (previous) {
        Object.defineProperty(parent, key, previous);
      } else {
        Reflect.deleteProperty(parent, key);
      }
    }
  };
}

export function createPatcher(owner: string, scope: ModuleScope): Patcher {
  scope.assertActive("create a patcher");

  const disposers = new Set<Disposer>();
  const named = new Map<string, Disposer>();
  const label = (name: string) => `${owner}/${name}`;

  function track(id: string, disposer: Disposer, factoryPatch = false): Disposer {
    const release = factoryPatch ? scope.markFactoryPatch(id) : undefined;
    let disposed = false;
    const tracked = () => {
      if (disposed) {
        return;
      }

      disposed = true;
      disposers.delete(tracked);
      if (named.get(id) === tracked) {
        named.delete(id);
      }
      release?.();
      disposer();
    };

    disposers.add(tracked);
    scope.defer(tracked);
    return tracked;
  }

  function register(id: string, create: () => Disposer, factoryPatch = false): Disposer {
    named.get(id)?.();
    const tracked = track(id, create(), factoryPatch);
    named.set(id, tracked);
    return tracked;
  }

  return {
    owner,
    scope,
    file(path, name, transform, options) {
      const id = label(name);
      scope.assertPatchPhase(`file patch '${id}'`);

      return register(
        id,
        () =>
          addSourceTransform({
            name: id,
            glob: path,
            transform,
            ...(options?.required === undefined ? {} : { required: options.required }),
            ...(options?.priority === undefined ? {} : { priority: options.priority })
          }),
        true
      );
    },
    module(match, name, transform, options) {
      const id = label(name);
      scope.assertPatchPhase(`module patch '${id}'`);
      return register(id, () => getBackend().module(match, id, transform, options ?? {}), true);
    },
    runtime(filter, name, apply) {
      const id = label(name);
      return register(id, () => getBackend().runtime(filter, id, apply));
    },
    waitForGlobal(name, onAssign) {
      const id = label(name);
      named.get(id)?.();

      const capture = captureGlobal(name, owner, scope, onAssign);
      const tracked = track(id, capture.dispose);
      named.set(id, tracked);
      return capture.promise;
    },
    health() {
      return getHealthEntries().filter((entry) => entry.name.startsWith(`${owner}/`));
    },
    invalidate() {
      backend?.invalidate?.();
    },
    dispose() {
      for (const disposer of [...disposers]) {
        disposer();
      }

      disposers.clear();
      named.clear();
      backend?.invalidate?.();
    }
  };
}

export function createModulePatcher(context: {
  module: { getIdentifier(): string };
  scope: ModuleScope;
}): Patcher {
  return createPatcher(context.module.getIdentifier(), context.scope);
}

export function createSystemPatcher(owner: string): Patcher {
  return createPatcher(owner, SYSTEM_SCOPE);
}

export function replace(
  find: Match,
  replacement: PatchReplacement["replace"],
  optional = false
): ReplacementTransform {
  return replaceAll({ match: find, replace: replacement, optional });
}

export function replaceAll(...replacements: PatchReplacement[]): ReplacementTransform {
  const transform = ((source: string) => {
    let next = source;

    for (const replacement of replacements) {
      next = next.replace(replacement.match as never, replacement.replace as never);
    }

    return next;
  }) as ReplacementTransform;

  Object.defineProperty(transform, REPLACEMENTS, { value: replacements });
  return transform;
}
