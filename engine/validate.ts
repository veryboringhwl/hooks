import type {
  Catalog,
  CatalogModule,
  CatalogVersion,
  LifecycleAdviceLevel,
  Metadata,
  VersionRecord,
  ModuleRecord,
  Vault
} from "./types.js";

function record(value: unknown, path: string): Record<string, unknown> {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError(`${path} must be an object`);
  }

  return value as Record<string, unknown>;
}

function string(value: unknown, path: string): string {
  if (typeof value !== "string" || value.length === 0) {
    throw new TypeError(`${path} must be a non-empty string`);
  }

  return value;
}

function text(value: unknown, path: string): string {
  if (typeof value !== "string") {
    throw new TypeError(`${path} must be a string`);
  }

  return value;
}

function boolean(value: unknown, path: string): boolean {
  if (typeof value !== "boolean") {
    throw new TypeError(`${path} must be a boolean`);
  }

  return value;
}

function stringList(value: unknown, path: string): string[] {
  if (!Array.isArray(value) || value.some((entry) => typeof entry !== "string")) {
    throw new TypeError(`${path} must be an array of strings`);
  }

  return [...value];
}

function stringRecord(value: unknown, path: string): Record<string, string> {
  const source = record(value, path);
  const result: Record<string, string> = {};

  for (const [key, entry] of Object.entries(source)) {
    result[key] = string(entry, `${path}.${key}`);
  }

  return result;
}

const LIFECYCLE_ADVICE = new Set<LifecycleAdviceLevel>([
  "not-needed",
  "reload-suggested",
  "reload-needed",
  "restart-needed"
]);

function advice(value: unknown, path: string): LifecycleAdviceLevel {
  if (typeof value !== "string" || !LIFECYCLE_ADVICE.has(value as LifecycleAdviceLevel)) {
    throw new TypeError(`${path} must be one of ${[...LIFECYCLE_ADVICE].join(", ")}`);
  }

  return value as LifecycleAdviceLevel;
}

export function validateMetadata(value: unknown, identifier: string): Metadata {
  const source = record(value, `metadata for '${identifier}'`);
  const entries = record(source["entries"] ?? {}, `metadata for '${identifier}'.entries`);

  const name = string(source["name"], `metadata for '${identifier}'.name`);
  if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) {
    throw new TypeError(`metadata for '${identifier}'.name must match ^[a-z0-9][a-z0-9-]*$`);
  }

  return {
    name,
    ...(source["displayName"] === undefined
      ? {}
      : {
          displayName: string(source["displayName"], `metadata for '${identifier}'.displayName`)
        }),
    tags: stringList(source["tags"], `metadata for '${identifier}'.tags`),
    version: string(source["version"], `metadata for '${identifier}'.version`),
    authors: stringList(source["authors"], `metadata for '${identifier}'.authors`),
    description: string(source["description"], `metadata for '${identifier}'.description`),
    dependencies: stringRecord(
      source["dependencies"] ?? {},
      `metadata for '${identifier}'.dependencies`
    ),
    ...(source["preview"] === undefined
      ? {}
      : { preview: string(source["preview"], `metadata for '${identifier}'.preview`) }),
    ...(source["readme"] === undefined
      ? {}
      : { readme: string(source["readme"], `metadata for '${identifier}'.readme`) }),
    ...(source["$schema"] === undefined
      ? {}
      : { $schema: string(source["$schema"], `metadata for '${identifier}'.$schema`) }),
    entries: {
      ...(entries["js"] === undefined
        ? {}
        : { js: string(entries["js"], `metadata for '${identifier}'.entries.js`) }),
      ...(entries["css"] === undefined
        ? {}
        : { css: string(entries["css"], `metadata for '${identifier}'.entries.css`) }),
      ...(entries["patches"] === undefined
        ? {}
        : {
            patches: string(entries["patches"], `metadata for '${identifier}'.entries.patches`)
          }),
      ...(entries["preload"] === undefined
        ? {}
        : {
            preload: string(entries["preload"], `metadata for '${identifier}'.entries.preload`)
          })
    },
    ...(source["incompatible"] === undefined
      ? {}
      : {
          incompatible: stringList(
            source["incompatible"],
            `metadata for '${identifier}'.incompatible`
          )
        }),
    ...(source["suggested"] === undefined
      ? {}
      : {
          suggested: stringList(source["suggested"], `metadata for '${identifier}'.suggested`)
        }),
    ...(source["lifecycleAdvice"] === undefined
      ? {}
      : {
          lifecycleAdvice: advice(
            source["lifecycleAdvice"],
            `metadata for '${identifier}'.lifecycleAdvice`
          )
        }),
    ...(source["hasVault"] === undefined
      ? {}
      : { hasVault: boolean(source["hasVault"], `metadata for '${identifier}'.hasVault`) })
  };
}

function validateCatalogVersion(value: unknown, path: string): CatalogVersion {
  const source = record(value, path);

  return {
    artifacts: stringList(source["artifacts"] ?? [], `${path}.artifacts`),
    checksum: text(source["checksum"] ?? "", `${path}.checksum`),
    ...(source["dependencies"] === undefined
      ? {}
      : { dependencies: stringRecord(source["dependencies"], `${path}.dependencies`) })
  };
}

function validateVersionRecord(value: unknown, path: string): VersionRecord {
  const source = record(value, path);

  return {
    ...validateCatalogVersion(value, path),
    installed: boolean(source["installed"] ?? false, `${path}.installed`)
  };
}

function validateCatalogModule(value: unknown, identifier: string): CatalogModule {
  const source = record(value, `catalog module '${identifier}'`);
  const versions = record(source["v"] ?? {}, `catalog module '${identifier}'.v`);
  const result: Record<string, CatalogVersion> = {};

  for (const [version, entry] of Object.entries(versions)) {
    result[version] = validateCatalogVersion(
      entry,
      `catalog module '${identifier}' version ${version}`
    );
  }

  return { v: result };
}

function validateModuleRecord(value: unknown, identifier: string): ModuleRecord {
  const source = record(value, `vault module '${identifier}'`);
  const versions = record(source["v"] ?? {}, `vault module '${identifier}'.v`);
  const result: Record<string, VersionRecord> = {};

  for (const [version, record] of Object.entries(versions)) {
    result[version] = validateVersionRecord(
      record,
      `vault module '${identifier}' version ${version}`
    );
  }

  return {
    ...(source["enabled"] === undefined
      ? {}
      : { enabled: string(source["enabled"], `vault module '${identifier}'.enabled`) }),
    v: result
  };
}

export function validateCatalog(value: unknown): Catalog {
  const source = record(value, "catalog");
  const modules = record(source["modules"] ?? {}, "catalog.modules");
  const result: Record<string, CatalogModule> = {};

  for (const [identifier, stored] of Object.entries(modules)) {
    result[identifier] = validateCatalogModule(stored, identifier);
  }

  const { recommended } = source;

  return {
    ...(recommended === undefined
      ? {}
      : { recommended: stringList(recommended, "catalog.recommended") }),
    modules: result
  };
}

export function validateVault(value: unknown): Vault {
  const source = record(value, "vault");
  const modules = record(source["modules"] ?? {}, "vault.modules");
  const result: Record<string, ModuleRecord> = {};

  for (const [identifier, stored] of Object.entries(modules)) {
    result[identifier] = validateModuleRecord(stored, identifier);
  }

  const { recommended } = source;

  return {
    ...(recommended === undefined
      ? {}
      : { recommended: stringList(recommended, "vault.recommended") }),
    modules: result
  };
}
