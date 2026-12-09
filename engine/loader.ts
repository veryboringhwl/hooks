import {
  DAEMON_HTTP_TIMEOUT_MS,
  DAEMON_HTTP_URL,
  DAEMON_RENDERER_HEADERS,
  SPOTIFY_VERSION,
  SPOTIFY_VERSION_VALID
} from "../env.js";
import { updateHealth } from "../health.js";
import { getInternal } from "../internal.js";
import { fetchJson, fetchOptionalJson } from "../runtime/fetch.js";
import { showDiagnostic } from "../runtime/overlay.js";
import { reportError } from "../runtime/report.js";
import { fetchBlacklist, filterBlocked } from "./blacklist.js";
import { matches } from "./semver.js";
import { RootModule } from "./tree.js";
import { validateCatalog, validateVault } from "./validate.js";

import type { Blacklist } from "./blacklist.js";
import type { ModuleInstance } from "./instance.js";
import type { Module } from "./tree.js";
import type { Catalog, ModuleIdentifier, Vault } from "./types.js";

const LOCAL_VAULT_URL = "/modules/vault.json";
const CATALOG_URL = `${DAEMON_HTTP_URL}/modules/catalog`;

let catalogRecommended: ModuleIdentifier[] = [];

export function getRecommendedModules(): readonly ModuleIdentifier[] {
  return catalogRecommended;
}

export interface ModuleUpdateInfo {
  id: string;
  current: string;
  target: string;
  enabled: boolean;
}

async function requestModuleUpdates(method: "GET" | "POST"): Promise<ModuleUpdateInfo[]> {
  const url = `${DAEMON_HTTP_URL}/modules/updates`;
  try {
    const payload = await fetchJson<unknown>(url, {
      method,
      headers: DAEMON_RENDERER_HEADERS,
      signal: AbortSignal.timeout(DAEMON_HTTP_TIMEOUT_MS)
    });
    if (!Array.isArray(payload)) {
      throw new TypeError("module updates returned a non-array payload");
    }

    return payload.map((entry, index) => {
      if (entry === null || typeof entry !== "object") {
        throw new TypeError(`module update ${index} is not an object`);
      }
      const record = entry as Record<string, unknown>;
      if (
        typeof record["id"] !== "string" ||
        typeof record["current"] !== "string" ||
        typeof record["target"] !== "string" ||
        typeof record["enabled"] !== "boolean"
      ) {
        throw new TypeError(`module update ${index} has an invalid shape`);
      }
      return {
        id: record["id"],
        current: record["current"],
        target: record["target"],
        enabled: record["enabled"]
      };
    });
  } catch (error) {
    reportError("Module updates", error, "module-updates");
    throw error;
  }
}

export function fetchModuleUpdates(): Promise<ModuleUpdateInfo[]> {
  return requestModuleUpdates("GET");
}

export function applyModuleUpdates(): Promise<ModuleUpdateInfo[]> {
  return requestModuleUpdates("POST");
}

export async function fetchDisablePlan(identifier: string): Promise<string[]> {
  const url = `${DAEMON_HTTP_URL}/modules/disable-plan?id=${encodeURIComponent(identifier)}`;
  try {
    const payload = await fetchJson<{ dependants?: unknown }>(url, {
      headers: DAEMON_RENDERER_HEADERS,
      signal: AbortSignal.timeout(DAEMON_HTTP_TIMEOUT_MS)
    });
    if (
      !Array.isArray(payload.dependants) ||
      payload.dependants.some((entry) => typeof entry !== "string")
    ) {
      throw new TypeError("disable plan returned an invalid dependants list");
    }
    return payload.dependants;
  } catch (error) {
    reportError(`Disable plan for '${identifier}'`, error, `disable-plan:${identifier}`);
    throw error;
  }
}

async function initModules(
  vault: Vault,
  fromVault: boolean,
  blacklist: Blacklist
): Promise<Module[]> {
  const entries = Object.entries(vault.modules).flatMap(([identifier, stored]) => {
    const filtered = filterBlocked(identifier, stored, blacklist);
    return filtered === null ? [] : [[identifier, filtered] as const];
  });
  const results = await Promise.allSettled(
    entries.map(([identifier, stored]) =>
      RootModule.INSTANCE.newDescendant(identifier, stored, fromVault)
    )
  );

  const modules: Module[] = [];

  for (const [index, result] of results.entries()) {
    if (result.status === "fulfilled") {
      result.value.reconcileEnabled();
      modules.push(result.value);
      continue;
    }

    reportError(`Instantiating module '${entries[index]?.[0] ?? "unknown"}'`, result.reason);
  }

  return modules;
}

async function fetchLocalVault(): Promise<Vault | null> {
  try {
    const raw = await fetchOptionalJson<unknown>(`${LOCAL_VAULT_URL}?t=${Date.now()}`, {
      quiet: true
    });
    return raw === null ? null : validateVault(raw);
  } catch (error) {
    reportError("Local vault", error, "vault");
    return null;
  }
}

export async function loadLocalModules(): Promise<Module[]> {
  const vault = await fetchLocalVault();
  if (!vault) {
    console.info("[hooks] no local vault; running hooks only");
    return [];
  }

  const blacklist = await fetchBlacklist();
  return await initModules(vault, true, blacklist);
}

function catalogForCurrentSpotify(catalog: Catalog): Catalog {
  if (!SPOTIFY_VERSION_VALID) {
    return catalog;
  }

  const modules: Catalog["modules"] = {};
  for (const [identifier, stored] of Object.entries(catalog.modules)) {
    const versions = Object.fromEntries(
      Object.entries(stored.v).filter(([, record]) => {
        const requirement = record.dependencies?.["Spotify"];
        if (requirement === undefined) {
          return true;
        }
        try {
          return matches(SPOTIFY_VERSION, requirement);
        } catch {
          return false;
        }
      })
    );

    if (Object.keys(versions).length > 0) {
      modules[identifier] = { ...stored, v: versions };
    }
  }

  return { ...catalog, modules };
}

export async function loadCatalogModules(): Promise<boolean> {
  let raw: unknown;
  try {
    raw = await fetchJson<unknown>(CATALOG_URL, {
      headers: DAEMON_RENDERER_HEADERS,
      signal: AbortSignal.timeout(DAEMON_HTTP_TIMEOUT_MS)
    });
  } catch (error) {
    reportError("Module catalog", error, "catalog");
    return false;
  }

  let catalog: Catalog;
  try {
    catalog = validateCatalog(raw);
  } catch (error) {
    reportError("Module catalog", error, "catalog");
    return false;
  }

  catalog = catalogForCurrentSpotify(catalog);
  catalogRecommended = (catalog.recommended ?? []).filter(
    (identifier) => catalog.modules[identifier] !== undefined
  );
  const entries = Object.entries(catalog.modules);

  const results = await Promise.allSettled(
    entries.map(async ([identifier, stored]) => {
      const module = await RootModule.INSTANCE.getDescendantOrNew(identifier);
      await module.initCatalog(stored.v);
      module.reconcileEnabled();
    })
  );

  for (const [index, result] of results.entries()) {
    if (result.status === "rejected") {
      reportError(`Hydrating remote module '${entries[index]?.[0] ?? "unknown"}'`, result.reason);
    }
  }

  return true;
}

export async function refreshLocalModules(): Promise<void> {
  const vault = await fetchLocalVault();
  if (!vault) {
    return;
  }

  for (const [identifier, stored] of Object.entries(vault.modules)) {
    const module = await RootModule.INSTANCE.getDescendantOrNew(identifier);
    await module.init(stored.v, true);
  }

  for (const module of RootModule.INSTANCE.getDescendantsByDepth()) {
    if (module.getIdentifier() === "Spotify") {
      continue;
    }

    const stored = vault.modules[module.getIdentifier()];
    for (const [version, instance] of module.instances) {
      const record = stored?.v[version];
      if (record === undefined) {
        instance.forceForget();
        continue;
      }

      instance.markStored();
      if (record.installed) {
        instance.forceInstall();
      }
    }

    module.enabled = stored?.enabled ?? null;
    module.reconcileEnabled();
  }
}

export function getEnabledInstances(): ModuleInstance[] {
  const instances: ModuleInstance[] = [];

  for (const module of RootModule.INSTANCE.getDescendantsByBreadth()) {
    const instance = module.getEnabledInstance();
    if (instance && instance.metadata?.tags.includes("builtin") !== true) {
      instances.push(instance);
    }
  }

  return instances;
}

async function runForEnabledInstances(
  label: string,
  action: (instance: ModuleInstance) => Promise<boolean>
): Promise<void> {
  const instances = getEnabledInstances();
  const results = await Promise.allSettled(instances.map(action));

  for (const [index, result] of results.entries()) {
    if (result.status === "rejected") {
      reportError(`${label} '${instances[index]?.getIdentifier() ?? "unknown"}'`, result.reason);
    }
  }
}

export function loadEnabledPatches(): Promise<void> {
  return runForEnabledInstances("Loading patches for", (instance) => instance.loadPatches());
}

export function loadEnabledCss(): Promise<void> {
  return runForEnabledInstances("Loading styles for", (instance) => instance.loadCss());
}

export async function startEnabledModules(): Promise<void> {
  const instances = getEnabledInstances();
  if (instances.length === 0) {
    updateHealth("modules:ready", {
      kind: "readiness",
      name: "modules",
      status: "ok",
      detail: "no modules installed",
      replace: true
    });
    return;
  }

  const gate = getInternal().__appReady;
  if (gate === undefined) {
    await beginModules(instances);
    return;
  }

  updateHealth("modules:ready", {
    kind: "readiness",
    name: "modules",
    status: "pending",
    detail: "waiting for app readiness",
    replace: true
  });

  try {
    await gate;
  } catch (error) {
    showDiagnostic("app readiness", error, {
      actions: [{ label: "Reload", onClick: () => document.location.reload(), primary: true }]
    });
    updateHealth("modules:ready", {
      kind: "readiness",
      name: "modules",
      status: "error",
      errors: 1,
      detail: "modules were not started because the app never became ready",
      lastError: error,
      replace: true
    });
    return;
  }

  await beginModules(instances);
}

async function beginModules(instances: readonly ModuleInstance[]): Promise<void> {
  const startedAt = performance.now();

  const results = await Promise.allSettled(instances.map((instance) => instance.load()));
  const failed = results.filter(
    (result) => result.status === "rejected" || result.value === false
  ).length;
  updateHealth("modules:ready", {
    kind: "readiness",
    name: "modules",
    status: failed === 0 ? "ok" : "error",
    matches: instances.length,
    changes: instances.length - failed,
    errors: failed,
    detail: `${instances.length - failed}/${instances.length} loaded in ${Math.round(performance.now() - startedAt)}ms`,
    replace: true
  });

  if (failed > 0) {
    console.error(`[hooks] ${failed} module(s) failed to load; run 'bun run diag'`);
  }
}
