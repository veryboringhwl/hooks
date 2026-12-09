import { readFileSync } from "node:fs";

import { fetchDiagnostics, mappingProblems, patchProblems } from "./diagnostics.js";

function fail(messages: string[]): never {
  console.error("[drift] failed");
  for (const message of messages) {
    console.error("  - " + message);
  }
  process.exit(1);
}

const diagnostics = await fetchDiagnostics().catch((error: unknown) => {
  console.error("[drift] " + (error instanceof Error ? error.message : String(error)));
  process.exit(1);
});

const problems: string[] = [];

for (const id of ["readiness:runtime", "readiness:std"]) {
  const entry = diagnostics.health.entries.find((candidate) => candidate.id === id);
  if (entry === undefined) {
    problems.push("missing readiness entry: " + id);
  } else if (entry.status !== "ok") {
    problems.push(id + " is " + entry.status + ": " + (entry.detail ?? "no detail"));
  }
}

try {
  const generated = readFileSync(new URL("../PlatformAutoGen.d.ts", import.meta.url), "utf8");
  const version = /Spotify version: (\S+)/.exec(generated)?.[1];
  if (!version) {
    problems.push("PlatformAutoGen.d.ts has no generated Spotify version header");
  } else if (version !== diagnostics.build.spotify) {
    problems.push(
      "generated Platform types are from Spotify " +
        version +
        " but this client is " +
        diagnostics.build.spotify +
        "; run 'bun run typegen' and rebuild hooks"
    );
  }
} catch (error) {
  problems.push(
    "PlatformAutoGen.d.ts is unreadable: " +
      (error instanceof Error ? error.message : String(error))
  );
}

for (const name of diagnostics.missingRequired) {
  problems.push("required patch never applied: " + name);
}

if (diagnostics.health.summary.error > 0) {
  problems.push(diagnostics.health.summary.error + " health entries report errors");
}

if (diagnostics.health.summary.warn > 0) {
  problems.push(diagnostics.health.summary.warn + " health entries report warnings");
}

for (const issue of diagnostics.health.issues) {
  problems.push("issue " + issue.scope + " (" + issue.count + "x): " + issue.message);
}

problems.push(...mappingProblems(diagnostics.mappings));

const settingsChunks = ["xpui-desktop-routes-settings", "xpui-routes-desktop-settings"];
if (!diagnostics.chunks.some((chunk) => settingsChunks.includes(chunk.name))) {
  problems.push("no settings chunk found; expected one of: " + settingsChunks.join(", "));
}

problems.push(...patchProblems(diagnostics.patches));

if (problems.length > 0) {
  fail(problems);
}

console.log(
  "[drift] ok: " +
    diagnostics.health.summary.ok +
    " healthy entries, " +
    diagnostics.health.summary.pending +
    " pending, " +
    diagnostics.mappings.filter((mapping) => mapping.status === "resolved").length +
    " mappings resolved, " +
    diagnostics.patches.filter((patch) => patch.health === "applied").length +
    " patches applied, " +
    diagnostics.patches.filter((patch) => patch.health === "waiting").length +
    " waiting"
);
