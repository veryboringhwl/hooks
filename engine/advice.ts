import { LifecycleAdvice, setAdviceSource } from "../lifecycleAdvice.js";

import type { ModuleInstance } from "./instance.js";

export type ModuleLifecycleAction = "install" | "enable" | "disable" | "uninstall" | "forget";

function adviceFromMetadata(level: string | undefined, id: string): LifecycleAdvice | null {
  switch (level) {
    case undefined:
      return null;
    case "not-needed":
      return LifecycleAdvice.NotNeeded;
    case "reload-suggested":
      return LifecycleAdvice.ReloadSuggested;
    case "reload-needed":
      return LifecycleAdvice.ReloadNeeded;
    case "restart-needed":
      return LifecycleAdvice.RestartNeeded;
    default:
      throw new Error("[hooks] invalid lifecycleAdvice '" + level + "' for '" + id + "'");
  }
}

export function getModuleLifecycleAdvice(instance: ModuleInstance): LifecycleAdvice {
  const declared = adviceFromMetadata(instance.metadata?.lifecycleAdvice, instance.getIdentifier());

  if (declared !== null) {
    return declared;
  }

  return instance.metadata?.entries.patches !== undefined ||
    instance.metadata?.entries.preload !== undefined
    ? LifecycleAdvice.ReloadNeeded
    : LifecycleAdvice.ReloadSuggested;
}

export function getUnloadLifecycleAdvice(instance: ModuleInstance): LifecycleAdvice {
  return Math.max(getModuleLifecycleAdvice(instance), LifecycleAdvice.ReloadNeeded);
}

function source(instance: ModuleInstance): string {
  return `module:${instance.getModuleIdentifier()}`;
}

export function adviseModule(instance: ModuleInstance, action: ModuleLifecycleAction): void {
  const advice =
    action === "install" || action === "uninstall" || action === "forget"
      ? LifecycleAdvice.ReloadNeeded
      : (instance.getPageReloadAdvice() ?? getModuleLifecycleAdvice(instance));

  setAdviceSource(source(instance), advice);
}

export function adviseModuleUnload(instance: ModuleInstance, advice: LifecycleAdvice): void {
  setAdviceSource(source(instance), advice);
}
