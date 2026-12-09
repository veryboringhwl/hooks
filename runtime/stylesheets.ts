import { updateHealth } from "../health.js";
import { recordPhase } from "./timings.js";

export function adoptStyleSheet(sheet: CSSStyleSheet): void {
  const current = document.adoptedStyleSheets;
  if (current.includes(sheet)) {
    return;
  }

  document.adoptedStyleSheets = [...current, sheet];
}

export function releaseStyleSheet(sheet: CSSStyleSheet): void {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter(
    (candidate) => candidate !== sheet
  );
}

export type StylesheetInstallOutcome = "replaced" | "already" | "missing";

function findStylesheetLink(path: string): HTMLLinkElement | null {
  const expected = new URL(path, location.origin).pathname;

  for (const link of document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')) {
    if (new URL(link.href, location.origin).pathname === expected) {
      return link;
    }
  }

  return null;
}

function waitForStylesheet(link: HTMLLinkElement): Promise<void> {
  return new Promise((resolve, reject) => {
    link.addEventListener("load", () => resolve(), { once: true });
    link.addEventListener(
      "error",
      () => reject(new Error(`failed to load stylesheet ${link.href}`)),
      { once: true }
    );
  });
}

export async function replaceStylesheetLink(
  path: string,
  url: string
): Promise<StylesheetInstallOutcome> {
  const current = findStylesheetLink(path);

  if (!current) {
    updateHealth(`stylesheet:${path}`, {
      kind: "capture",
      name: path,
      matches: 0,
      status: "warn",
      detail: "stylesheet link not found"
    });
    return "missing";
  }

  if (current.dataset["spicetifySource"] === path || url === path || url === current.href) {
    return "already";
  }

  const startedAt = performance.now();
  const replacement = current.cloneNode() as HTMLLinkElement;
  replacement.href = url;
  replacement.removeAttribute("integrity");
  replacement.dataset["spicetifySource"] = path;

  const loaded = waitForStylesheet(replacement);
  current.after(replacement);

  try {
    await loaded;
  } catch (error) {
    replacement.remove();
    updateHealth(`stylesheet:${path}`, {
      kind: "capture",
      name: path,
      matches: 1,
      errors: 1,
      status: "error",
      detail: error instanceof Error ? error.message : String(error),
      lastError: error
    });
    throw error;
  }

  current.remove();
  const elapsed = performance.now() - startedAt;
  recordPhase(`stylesheet:${path}`, elapsed, { startedAt });
  updateHealth(`stylesheet:${path}`, {
    kind: "capture",
    name: path,
    matches: 1,
    changes: 1,
    status: "ok",
    detail: `transformed stylesheet in ${Math.round(elapsed)}ms`
  });
  return "replaced";
}
