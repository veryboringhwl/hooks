import { fetchOptionalJson } from "../runtime/fetch.js";
import { reportError } from "../runtime/report.js";

import type { ModuleRecord } from "./types.js";

const BLACKLIST_URL = "https://raw.githubusercontent.com/veryboringhwl/pkgs/main/blacklist.json";

export type BlacklistAction = "disable" | "remove";

export interface BlacklistEntry {
  versions?: string[];
  action: BlacklistAction;
  reason?: string;
}

export interface Blacklist {
  modules: Record<string, BlacklistEntry>;
}

const EMPTY: Blacklist = { modules: {} };
const CACHE_KEY = "spicetify.blacklist.v1";
let cached: Blacklist | null = readCache();
let inflight: Promise<Blacklist> | null = null;

export function cachedBlacklist(): Blacklist {
  return cached ?? EMPTY;
}

export function blacklistAvailable(): boolean {
  return cached !== null;
}

export function fetchBlacklist(): Promise<Blacklist> {
  inflight ??= loadBlacklist().finally(() => {
    inflight = null;
  });
  return inflight;
}

async function loadBlacklist(): Promise<Blacklist> {
  const raw = await fetchOptionalJson<unknown>(BLACKLIST_URL);
  if (raw === null) {
    return cachedBlacklist();
  }

  try {
    cached = validateBlacklist(raw);
    persistCache(cached);
    return cached;
  } catch (error) {
    reportError("module blacklist", error, "blacklist");
    return cachedBlacklist();
  }
}

function readCache(): Blacklist | null {
  try {
    const raw = globalThis.localStorage?.getItem(CACHE_KEY);
    if (raw === null || raw === undefined) {
      return null;
    }
    return validateBlacklist(JSON.parse(raw) as unknown);
  } catch {
    return null;
  }
}

function persistCache(blacklist: Blacklist): void {
  try {
    globalThis.localStorage?.setItem(CACHE_KEY, JSON.stringify(blacklist));
  } catch (error) {
    reportError("module blacklist cache", error, "blacklist");
  }
}

export function filterBlocked(
  identifier: string,
  stored: ModuleRecord,
  blacklist: Blacklist
): ModuleRecord | null {
  const versions: ModuleRecord["v"] = {};
  const { enabled: initialEnabled, v } = stored;
  let enabled = initialEnabled;

  for (const [version, record] of Object.entries(v)) {
    const blocked = blockedEntry(blacklist, identifier, version);
    if (blocked?.action === "remove") {
      console.warn(`[hooks] removing blocked module ${identifier}@${version}`);
      if (enabled === version) {
        enabled = undefined;
      }
      continue;
    }

    if (blocked?.action === "disable" && enabled === version) {
      console.warn(`[hooks] disabling blocked module ${identifier}@${version}`);
      enabled = undefined;
    }

    versions[version] = record;
  }

  if (Object.keys(versions).length === 0) {
    return null;
  }

  return { v: versions, ...(enabled === undefined ? {} : { enabled }) };
}

export function blockedEntry(
  blacklist: Blacklist,
  module: string,
  version: string
): BlacklistEntry | null {
  const entry = blacklist.modules[module];
  if (!entry) {
    return null;
  }

  if (!entry.versions || entry.versions.includes("*") || entry.versions.includes(version)) {
    return entry;
  }

  return null;
}

function validateBlacklist(value: unknown): Blacklist {
  const root = record(value, "blacklist");
  const { modules: rawModules = {} } = root;
  const modules = record(rawModules, "blacklist.modules");
  const result: Record<string, BlacklistEntry> = {};

  for (const [module, raw] of Object.entries(modules)) {
    const entry = record(raw, `blacklist.modules.${module}`);
    const { action, reason, versions } = entry;
    if (action !== "disable" && action !== "remove") {
      throw new TypeError(`blacklist.modules.${module}.action must be "disable" or "remove"`);
    }

    if (
      versions !== undefined &&
      (!Array.isArray(versions) || versions.some((item) => typeof item !== "string"))
    ) {
      throw new TypeError(`blacklist.modules.${module}.versions must be an array of strings`);
    }

    if (reason !== undefined && typeof reason !== "string") {
      throw new TypeError(`blacklist.modules.${module}.reason must be a string`);
    }

    result[module] = {
      action,
      ...(versions === undefined ? {} : { versions: [...versions] }),
      ...(reason === undefined ? {} : { reason })
    };
  }

  return { modules: result };
}

function record(value: unknown, path: string): Record<string, unknown> {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError(`${path} must be an object`);
  }

  return value as Record<string, unknown>;
}
