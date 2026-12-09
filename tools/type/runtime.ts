import type { DescribedMember } from "./types.js";

export const IDENTIFIER = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
export const FUNCTION_MEMBER = new Set([
  "length",
  "name",
  "prototype",
  "caller",
  "callee",
  "arguments"
]);
export const IGNORED_MEMBERS = new Set(["constructor", "__proto__"]);
export const BOOLEAN_METHOD = /^(is|has|can|should|supports|contains|includes|getIs|getHas)/;
export const READ_METHOD = /^(get|is|has|can|should|supports)/;
export const ROOT_CONFIG_GETTERS = new Set([
  "getFeatureFlags",
  "getPlatformData",
  "getRemoteConfiguration",
  "getRemoteConfigurationWithLocalOverrides",
  "getSEOExperiments"
]);
export const MAX_DATA_KEYS = 128;

export const isPromiseLike = (value: unknown): boolean =>
  value !== null &&
  (typeof value === "object" || typeof value === "function") &&
  typeof (value as { then?: unknown }).then === "function";

export const isAsyncFunction = (value: (...args: any[]) => unknown): boolean => {
  try {
    return (
      value.constructor?.name === "AsyncFunction" ||
      /^async\b/.test(Function.prototype.toString.call(value))
    );
  } catch {
    return false;
  }
};

export const isWebApi = (value: unknown): boolean => {
  if (value === null || (typeof value !== "object" && typeof value !== "function")) {
    return false;
  }

  if (typeof window !== "undefined" && value === window) return true;
  if (typeof document !== "undefined" && value === document) return true;
  if (typeof navigator !== "undefined" && value === navigator) return true;
  if (typeof location !== "undefined" && value === location) return true;
  if (typeof history !== "undefined" && value === history) return true;
  if (typeof performance !== "undefined" && value === performance) return true;
  if (typeof localStorage !== "undefined" && value === localStorage) return true;
  if (typeof sessionStorage !== "undefined" && value === sessionStorage) return true;
  if (typeof screen !== "undefined" && value === screen) return true;
  if (typeof crypto !== "undefined" && value === crypto) return true;

  try {
    if (typeof Node !== "undefined" && value instanceof Node) return true;
    if (typeof Window !== "undefined" && value instanceof Window) return true;
    if (typeof Document !== "undefined" && value instanceof Document) return true;
    if (typeof Location !== "undefined" && value instanceof Location) return true;
    if (typeof History !== "undefined" && value instanceof History) return true;
    if (typeof Navigator !== "undefined" && value instanceof Navigator) return true;
  } catch {}

  let constructorName = "";
  try {
    constructorName = (value as { constructor?: { name?: string } }).constructor?.name ?? "";
  } catch {
    return false;
  }

  return /^(Window|Document|HTML|SVG|CSS|DOM|Node|Element|Event|Navigator|Location|History|Screen|Performance|Storage|Crypto|Cache|Media|Audio|WebGL|Canvas|File|Blob|URL|Request|Response|Headers|Abort|RTCPeer|MutationObserver|ResizeObserver|IntersectionObserver|VisualViewport|Worker|MessageChannel|BroadcastChannel|TextMetrics|Path2D|ImageData|ImageBitmap|Clipboard|Geolocation|Notification|ServiceWorker)/.test(
    constructorName
  );
};

export const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
  if (value instanceof Map || value instanceof Set || isPromiseLike(value)) return false;
  if (isWebApi(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
};

export const formatKey = (name: string): string =>
  IDENTIFIER.test(name) ? name : JSON.stringify(name);

export const valueShape = (value: unknown): string => {
  if (value === null) return "null";
  const kind = typeof value;
  if (kind !== "object" && kind !== "function") return kind;
  if (isWebApi(value)) return "web";
  if (isPromiseLike(value)) return "promise";
  if (Array.isArray(value)) return "array";
  if (value instanceof Map) return "map";
  if (value instanceof Set) return "set";
  if (typeof value === "function") return "function";
  return "object";
};

export function collectDescriptors(
  value: unknown,
  skip: ReadonlySet<string> = IGNORED_MEMBERS
): Map<string, { descriptor: PropertyDescriptor; owner: unknown }> {
  const result = new Map<string, { descriptor: PropertyDescriptor; owner: unknown }>();
  const seen = new Set<unknown>();
  let current: unknown = value;
  const isFunction = typeof value === "function";

  while (current !== null && current !== Object.prototype && current !== Function.prototype) {
    if (seen.has(current)) break;
    seen.add(current);

    let descriptors: PropertyDescriptorMap = {};
    try {
      descriptors = Object.getOwnPropertyDescriptors(current as object);
    } catch {
      break;
    }

    for (const [name, descriptor] of Object.entries(descriptors)) {
      if (IGNORED_MEMBERS.has(name) || skip.has(name)) continue;
      if (isFunction && FUNCTION_MEMBER.has(name)) continue;
      if (!result.has(name)) result.set(name, { descriptor, owner: value });
    }

    try {
      current = Object.getPrototypeOf(current);
    } catch {
      break;
    }
  }

  return result;
}

export function describeObject(value: unknown): DescribedMember[] {
  const descriptors = collectDescriptors(value);
  const members: DescribedMember[] = [];

  for (const [name, { descriptor, owner }] of descriptors) {
    let memberValue: unknown;
    if (descriptor.get) {
      try {
        memberValue = (value as Record<string, unknown>)[name];
      } catch {
        memberValue = undefined;
      }
    } else {
      memberValue = descriptor.value;
    }

    const isMethod = typeof memberValue === "function";
    const arity = isMethod ? (memberValue as (...args: any[]) => unknown).length : 0;
    const async = isMethod ? isAsyncFunction(memberValue as (...args: any[]) => unknown) : false;
    const shape = isMethod
      ? "m:" + String(arity) + ":" + String(async)
      : "p:" + valueShape(memberValue);

    members.push({
      name,
      kind: isMethod ? "method" : "property",
      arity,
      isAsync: async,
      readonly: Boolean(descriptor.get) || descriptor.writable === false,
      optional: memberValue === undefined,
      owner,
      value: memberValue,
      shape
    });
  }

  return members.sort((left, right) => left.name.localeCompare(right.name));
}

export function isApiLike(value: unknown): boolean {
  if (value === null || typeof value !== "object") return false;
  if (isWebApi(value) || Array.isArray(value) || value instanceof Map || value instanceof Set) {
    return false;
  }
  if (isPromiseLike(value)) return false;

  for (const { descriptor } of collectDescriptors(value).values()) {
    if (typeof descriptor.value === "function") return true;
  }
  return false;
}
