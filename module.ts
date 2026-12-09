export type {
  Catalog,
  CatalogModule,
  CatalogVersion,
  IndexLoadFn,
  IndexPatchFn,
  IndexPreloadFn,
  LoadContext,
  Metadata,
  PatchContext,
  ModuleIdentifier,
  LifecycleAdviceLevel,
  Version
} from "./engine/types.js";

export type { Comparator, SemVer, VersionRange } from "./engine/semver.js";
export { compare, matches, parse, parseRange, satisfies } from "./engine/semver.js";

export { createModulePatcher } from "./patch.js";

export { Module, RootModule } from "./engine/tree.js";
export { ModuleInstance } from "./engine/instance.js";
export { ModuleManager } from "./engine/manager.js";
export {
  applyModuleUpdates,
  fetchDisablePlan,
  fetchModuleUpdates,
  getRecommendedModules,
  loadCatalogModules,
  refreshLocalModules
} from "./engine/loader.js";
export type { ModuleUpdateInfo } from "./engine/loader.js";
export { reloadModules } from "./engine/reload.js";

export {
  getLifecycleAdvice,
  reportLifecycleAdvice,
  resetLifecycleAdvice,
  LifecycleAdvice,
  setAdviceSource,
  subscribeLifecycleAdvice
} from "./lifecycleAdvice.js";

export { dismissNotice, showNotice } from "./runtime/overlay.js";
export type { NoticeAction, NoticeLevel, NoticeOptions } from "./runtime/overlay.js";
