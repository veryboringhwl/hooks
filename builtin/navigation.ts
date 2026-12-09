import { reloadModules } from "../engine/reload.js";
import { getInternal } from "../internal.js";
import { reportError } from "../runtime/report.js";

const APP_SCHEME = "spotify:app:";
const RPC_SCHEME = "rpc:";
const RELOAD_PATH = "reload";

export function installNavigationInterceptor(): void {
  getInternal().__interceptNavigationUri = interceptNavigationUri;
}

function interceptNavigationUri(value: unknown): boolean {
  const uri = toUriString(value);

  if (!uri.startsWith(APP_SCHEME)) {
    return false;
  }

  let url: URL;
  try {
    url = new URL(uri.slice(APP_SCHEME.length), location.href);
  } catch (error) {
    reportError(`Parsing navigation URI '${uri}'`, error);
    return true;
  }

  if (url.protocol !== RPC_SCHEME) {
    return false;
  }

  if (url.pathname.startsWith(RELOAD_PATH)) {
    reload(url.searchParams.getAll("module"));
  }

  return true;
}

function toUriString(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }

  if (value instanceof String) {
    return value.toString();
  }

  if (value !== null && typeof value === "object") {
    const candidate = (value as { uri?: unknown }).uri;
    if (typeof candidate === "string") {
      return candidate;
    }

    const text = String(value);
    if (text !== "[object Object]") {
      return text;
    }
  }

  return "";
}

function reload(modules: string[]): void {
  if (modules.length === 0) {
    document.location.reload();
    return;
  }

  void reloadModules(modules).then(
    (outcome) => {
      if (outcome === "client-reload") {
        document.location.reload();
      }
    },
    (error: unknown) => reportError("Reloading modules", error)
  );
}
