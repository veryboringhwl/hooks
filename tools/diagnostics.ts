import { evaluate } from "./cdp.js";

export type MappingStatus = "dormant" | "pending" | "resolved" | "error";

export interface MappingDiagnostic {
  name: string;
  status: MappingStatus;
  owner: string;
  required: boolean;
  detail?: string;
  candidates: string[];
  executedCandidates: string[];
}

export interface PatchOutcomeDiagnostic {
  id: string;
  state: string;
  applied: number;
  attempted: number;
  errors: string[];
  conflicts: string[];
}

export interface PatchDiagnostic {
  name: string;
  required: boolean;
  all: boolean;
  health: "applied" | "partial" | "failed" | "skipped" | "waiting" | "broken" | "ambiguous";
  candidates: string[];
  outcomes: PatchOutcomeDiagnostic[];
}

export interface HealthSnapshot {
  total: number;
  pending: number;
  ok: number;
  warn: number;
  error: number;
}

export interface HealthIssue {
  scope: string;
  message: string;
  count: number;
}

export interface Diagnostics {
  build: { spotify: string; hooks: string };
  health: {
    summary: HealthSnapshot;
    issues: HealthIssue[];
    entries: Array<{ id: string; status: string; detail?: string }>;
  };
  mappings: MappingDiagnostic[];
  missingRequired: string[];
  patches: PatchDiagnostic[];
  chunks: Array<{ name: string; loaded: boolean }>;
}

export async function fetchDiagnostics(): Promise<Diagnostics> {
  const value = await evaluate("globalThis.__Internal?.__diagnostics?.() ?? null");
  if (!value) {
    throw new Error("std diagnostics are missing; the client is not running this hooks/std build");
  }

  return value as Diagnostics;
}

export function mappingProblems(mappings: MappingDiagnostic[]): string[] {
  const problems: string[] = [];

  for (const mapping of mappings) {
    if (mapping.status === "error") {
      problems.push("mapping " + mapping.name + ": " + (mapping.detail ?? "error"));
      continue;
    }

    if (mapping.status === "dormant") {
      if (mapping.required) {
        problems.push("required mapping " + mapping.name + " was never requested");
      }
      continue;
    }

    if (mapping.status !== "pending") {
      continue;
    }

    if (mapping.executedCandidates.length > 0) {
      problems.push(
        "mapping " +
          mapping.name +
          " is still pending after candidate module(s) " +
          mapping.executedCandidates.join(", ") +
          " executed"
      );
    } else if (mapping.required && mapping.candidates.length === 0) {
      problems.push(
        "required mapping " + mapping.name + " has no matching module; the anchor is gone"
      );
    }
  }

  return problems;
}

export function patchProblems(patches: PatchDiagnostic[]): string[] {
  const problems: string[] = [];

  for (const patch of patches) {
    if (patch.health === "broken") {
      problems.push(
        "patch " +
          patch.name +
          " matches no module in this build (required=" +
          patch.required +
          "); the anchor is gone"
      );
      continue;
    }

    if (patch.health === "ambiguous") {
      problems.push(
        "patch " +
          patch.name +
          " matches " +
          patch.candidates.length +
          " modules but is not marked 'all'"
      );
    }

    for (const outcome of patch.outcomes) {
      if (outcome.state === "applied" || outcome.state === "skipped") {
        continue;
      }

      const conflicts =
        outcome.conflicts.length > 0
          ? " (conflicts with " + outcome.conflicts.join(", ") + ")"
          : "";
      problems.push(
        "patch " +
          patch.name +
          " on module " +
          outcome.id +
          " is " +
          outcome.state +
          ": " +
          outcome.errors.join("; ") +
          conflicts
      );
    }
  }

  return problems;
}
