import { sendRequest } from "../runtime/daemon.js";
import { adviseModule } from "./advice.js";

import type { ModuleInstance } from "./instance.js";
import type { Module } from "./tree.js";

export const ModuleManager = {
  async install(instance: ModuleInstance): Promise<boolean> {
    const ok = await sendRequest("install", { id: instance.getIdentifier() });

    if (ok) {
      adviseModule(instance, "install");
    }

    return ok;
  },

  async enable(instance: ModuleInstance): Promise<boolean> {
    const ok = await sendRequest("enable", { id: instance.getIdentifier() });

    if (ok) {
      adviseModule(instance, "enable");
    }

    return ok;
  },

  async disable(module: Module, cascade = false): Promise<boolean> {
    const ok = await sendRequest("disable", {
      id: module.getIdentifier(),
      ...(cascade ? { cascade: "true" } : {})
    });

    if (ok) {
      const instance = module.getEnabledInstance();
      if (instance) {
        adviseModule(instance, "disable");
      }
    }

    return ok;
  },

  async uninstall(instance: ModuleInstance): Promise<boolean> {
    const ok = await sendRequest("uninstall", { id: instance.getIdentifier() });

    if (ok) {
      adviseModule(instance, "uninstall");
    }

    return ok;
  },

  async forget(instance: ModuleInstance): Promise<boolean> {
    const ok = await sendRequest("forget", { id: instance.getIdentifier() });

    if (ok) {
      adviseModule(instance, "forget");
    }

    return ok;
  }
};
