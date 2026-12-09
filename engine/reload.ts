import { reportError } from "../runtime/report.js";
import { RootModule } from "./tree.js";

export type ReloadOutcome = "reloaded" | "client-reload" | "failed";

export async function reloadModules(identifiers: string[]): Promise<ReloadOutcome> {
  const instances = identifiers.map((identifier) => {
    const instance = RootModule.INSTANCE.getDescendant(identifier)?.getEnabledInstance();
    if (!instance) {
      throw new Error(`Module '${identifier}' is not installed and enabled`);
    }
    return { identifier, instance };
  });

  if (instances.some(({ instance }) => instance.requiresClientReload())) {
    return "client-reload";
  }

  for (const { identifier, instance } of instances) {
    if (!(await instance.reload())) {
      reportError(`Reloading '${identifier}'`, new Error("Module could not be reloaded"));
      return "failed";
    }
  }

  return "reloaded";
}
