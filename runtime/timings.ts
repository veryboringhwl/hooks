import { getInternal } from "../internal.js";

export interface PatchTiming {
  name: string;
  ms: number;
  changed: boolean;
  ok: boolean;
  path: string;
}

export interface SourceTimingRecord {
  path: string;
  start: number;
  queue: number;
  network: number;
  wait: number;
  daemon: number | null;
  patch: number;
  blob: number;
  total: number;
  bytes: number;
  transformed: boolean;
  detailed: boolean;
  patches: { name: string; ms: number; changed: boolean; ok: boolean }[];
}

export interface PhaseTiming {
  name: string;
  start: number;
  ms: number;
  detail?: unknown;
}

export interface PhaseOptions {
  startedAt?: number;
  detail?: unknown;
}

const MODULE_PHASE = /^module:(.+):(patches|preload|css|deps|load)$/;
const SOURCE_ROW_LIMIT = 12;

const phases: PhaseTiming[] = [];
const sources: SourceTimingRecord[] = [];
const patches: PatchTiming[] = [];

export function recordPhase(name: string, ms: number, options: PhaseOptions = {}): void {
  phases.push({
    name,
    start: options.startedAt ?? performance.now() - ms,
    ms,
    ...(options.detail === undefined ? {} : { detail: options.detail })
  });
}

export function recordSource(record: SourceTimingRecord): void {
  sources.push(record);

  for (const patch of record.patches) {
    patches.push({ ...patch, path: record.path });
  }
}

export function getTimings(): {
  phases: PhaseTiming[];
  sources: SourceTimingRecord[];
  patches: PatchTiming[];
} {
  return {
    phases: [...phases],
    sources: [...sources],
    patches: [...patches]
  };
}

export function installTimingsGlobal(): void {
  const internal = getInternal();
  internal.__timings = getTimings;
  internal.__timingsSummary = logTimingsSummary;
}

function round(value: number): number {
  return Math.round(value * 10) / 10;
}

interface ModuleTotals {
  module: string;
  patches: number;
  preload: number;
  css: number;
  deps: number;
  load: number;
}

function collectModuleTotals(entries: readonly PhaseTiming[]): ModuleTotals[] {
  const grouped = new Map<
    string,
    Partial<Record<"patches" | "preload" | "css" | "deps" | "load", number>>
  >();

  for (const phase of entries) {
    const match = MODULE_PHASE.exec(phase.name);
    const module = match?.[1];
    const kind = match?.[2] as "patches" | "preload" | "css" | "deps" | "load" | undefined;
    if (module === undefined || kind === undefined) {
      continue;
    }

    const row = grouped.get(module) ?? {};
    row[kind] = (row[kind] ?? 0) + phase.ms;
    grouped.set(module, row);
  }

  return [...grouped].map(([module, row]) => ({
    module,
    patches: row.patches ?? 0,
    preload: row.preload ?? 0,
    css: row.css ?? 0,
    deps: row.deps ?? 0,
    load: row.load ?? 0
  }));
}

export function logTimingsSummary(): void {
  const timingData = getTimings();
  const modulePhases: PhaseTiming[] = [];
  const otherPhases: PhaseTiming[] = [];

  for (const phase of timingData.phases) {
    if (MODULE_PHASE.test(phase.name)) {
      modulePhases.push(phase);
    } else {
      otherPhases.push(phase);
    }
  }

  const phaseRows = otherPhases
    .slice()
    .sort((left, right) => left.start - right.start)
    .map((phase) => ({ start: round(phase.start), ms: round(phase.ms), phase: phase.name }));
  const modules = collectModuleTotals(modulePhases);
  const registrationRows = modules
    .map((module) => ({
      module: module.module,
      patches: round(module.patches),
      preload: round(module.preload),
      css: round(module.css),
      total: round(module.patches + module.preload + module.css)
    }))
    .filter((row) => row.total > 0)
    .sort((left, right) => right.total - left.total);
  const startupRows = modules
    .map((module) => ({
      module: module.module,
      depsWait: round(module.deps),
      load: round(module.load),
      total: round(module.deps + module.load)
    }))
    .filter((row) => row.total > 0)
    .sort((left, right) => right.total - left.total);
  const sourceRows = timingData.sources
    .slice()
    .map((source) => ({
      work: round(source.total - source.wait),
      network: round(source.network),
      classmap: source.daemon === null ? "" : round(source.daemon),
      patch: round(source.patch),
      blob: round(source.blob),
      wait: round(source.wait),
      queue: round(source.queue),
      kb: Math.round(source.bytes / 1024),
      path: source.path
    }))
    .sort((left, right) => right.work - left.work);
  const patchRows = timingData.patches
    .slice()
    .sort((left, right) => right.ms - left.ms)
    .map((patch) => ({
      ms: round(patch.ms),
      patch: patch.name,
      path: patch.path,
      result: patch.ok ? (patch.changed ? "changed" : "unchanged") : "FAILED"
    }));

  const topSource = sourceRows[0];
  const slowestPatch = patchRows[0];
  const headline = [
    topSource === undefined
      ? null
      : `${topSource.path} ${topSource.work}ms work (classmap ${topSource.classmap === "" ? "n/a" : topSource.classmap}, ` +
        `patch ${topSource.patch}, blob ${topSource.blob})`,
    slowestPatch === undefined ? null : `slowest patch ${slowestPatch.patch} ${slowestPatch.ms}ms`
  ]
    .filter((part): part is string => part !== null)
    .join(" · ");
  if (headline.length > 0) {
    console.info(`[hooks] timings: ${headline}`);
  }

  console.groupCollapsed(
    `[hooks] timings — ${timingData.sources.length} source(s), ${timingData.patches.length} patch(es), ` +
      `${modules.length} module(s)`
  );
  console.info("All values are milliseconds.");
  console.info("Order: boot phases → module registration → module startup → sources → patches.");
  console.info(
    "Boot phases nest: bootstrap contains preInit + init; init contains init:* and stylesheet."
  );
  console.info(
    "Sources: work = network + patch + blob; classmap is inside network. " +
      "wait = body decode + main-thread delay; queue = connection wait."
  );

  if (phaseRows.length > 0) {
    console.info("boot phases (start order)");
    console.table(phaseRows);
  }

  if (registrationRows.length > 0) {
    console.info(
      "module registration (preInit) — patches/preload evaluate module code; css applies its styles"
    );
    console.table(registrationRows);
  }

  if (startupRows.length > 0) {
    console.info(
      "module startup (after app ready) — depsWait waits for dependencies; " +
        "load imports/applies own JS; total = depsWait + load"
    );
    console.table(startupRows);
  }

  if (sourceRows.length > 0) {
    const visibleSources = sourceRows.slice(0, SOURCE_ROW_LIMIT);
    const label =
      sourceRows.length > SOURCE_ROW_LIMIT
        ? `sources (most work; ${SOURCE_ROW_LIMIT} of ${sourceRows.length})`
        : `sources (${sourceRows.length}, most work first)`;
    console.info(label);
    console.table(visibleSources);
    if (sourceRows.length > SOURCE_ROW_LIMIT) {
      console.info("Full source list: __Internal.__timings()");
    }
  }

  if (patchRows.length > 0) {
    console.info("patch application — synchronous transform time; only matched patches are listed");
    console.table(patchRows);
  }

  console.info("Full timing data: __Internal.__timings()");
  console.groupEnd();
}
