import { HOOKS_VERSION } from "./env.js";
import { getInternal } from "./internal.js";

export type HealthKind =
  | "boot"
  | "transform"
  | "module-patch"
  | "runtime-patch"
  | "capture"
  | "mapping"
  | "readiness";

export type HealthStatus = "pending" | "ok" | "warn" | "error";

export interface HealthEntry {
  id: string;
  kind: HealthKind;
  name: string;
  status: HealthStatus;
  matches: number;
  changes: number;
  errors: number;
  detail?: string;
  lastError?: unknown;
  updatedAt: number;
}

export interface HealthUpdate {
  kind: HealthKind;
  name: string;
  status?: HealthStatus;
  matches?: number;
  changes?: number;
  errors?: number;
  detail?: string;
  lastError?: unknown;
  replace?: boolean;
}

export interface HealthIssue {
  id: string;
  scope: string;
  message: string;
  cause?: unknown;
  count: number;
  firstAt: number;
  lastAt: number;
}

export interface HealthSnapshot {
  version: string;
  generatedAt: number;
  entries: HealthEntry[];
  issues: HealthIssue[];
  summary: {
    total: number;
    pending: number;
    ok: number;
    warn: number;
    error: number;
  };
}

const entries = new Map<string, HealthEntry>();
const issues = new Map<string, HealthIssue>();

function deriveStatus(entry: HealthEntry): HealthStatus {
  if (entry.errors > 0) {
    return "error";
  }

  if (entry.matches === 0) {
    return entry.status === "pending" ? "pending" : "warn";
  }

  if (entry.changes === 0 && entry.matches > 0) {
    return "warn";
  }

  return entry.status === "pending" ? "ok" : entry.status;
}

export function updateHealth(id: string, update: HealthUpdate): HealthEntry {
  const now = Date.now();
  const entry = entries.get(id) ?? {
    id,
    kind: update.kind,
    name: update.name,
    status: "pending",
    matches: 0,
    changes: 0,
    errors: 0,
    updatedAt: now
  };

  entry.kind = update.kind;
  entry.name = update.name;

  if (update.replace) {
    entry.matches = update.matches ?? 0;
    entry.changes = update.changes ?? 0;
    entry.errors = update.errors ?? 0;
  } else {
    entry.matches += update.matches ?? 0;
    entry.changes += update.changes ?? 0;
    entry.errors += update.errors ?? 0;
  }

  if (update.detail !== undefined) {
    entry.detail = update.detail;
  }

  if (update.lastError !== undefined) {
    entry.lastError = update.lastError;
  }

  if (update.status !== undefined) {
    entry.status = update.status;
  } else {
    entry.status = deriveStatus(entry);
  }

  entry.updatedAt = now;
  entries.set(id, entry);
  return entry;
}

export function getHealthEntries(): HealthEntry[] {
  return [...entries.values()].sort((left, right) => {
    if (left.kind !== right.kind) {
      return left.kind.localeCompare(right.kind);
    }

    return left.name.localeCompare(right.name);
  });
}

export function deleteHealth(id: string): void {
  entries.delete(id);
}

export function deleteIssues(prefix: string): void {
  for (const id of [...issues.keys()]) {
    if (id === prefix || id.startsWith(prefix)) {
      issues.delete(id);
    }
  }
}

export function reportIssue(scope: string, error: unknown, id = scope): HealthIssue {
  const now = Date.now();
  const existing = issues.get(id);

  if (existing) {
    existing.count++;
    existing.lastAt = now;
    existing.cause = error;
    return existing;
  }

  const issue: HealthIssue = {
    id,
    scope,
    message: error instanceof Error ? error.message : String(error),
    cause: error,
    count: 1,
    firstAt: now,
    lastAt: now
  };

  issues.set(id, issue);
  console.error(`[spicetify] ${scope}`, error);
  return issue;
}

export function getIssues(): HealthIssue[] {
  return [...issues.values()].sort((left, right) => right.lastAt - left.lastAt);
}

export function getHealthSnapshot(): HealthSnapshot {
  const all = getHealthEntries();
  const summary = {
    total: all.length,
    pending: 0,
    ok: 0,
    warn: 0,
    error: 0
  };

  for (const entry of all) {
    summary[entry.status]++;
  }

  return {
    version: HOOKS_VERSION,
    generatedAt: Date.now(),
    entries: all,
    issues: getIssues(),
    summary
  };
}

export function installHealthGlobal(): void {
  getInternal().__health = getHealthSnapshot;
}
