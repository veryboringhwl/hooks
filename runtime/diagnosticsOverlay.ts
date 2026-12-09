import { button } from "./overlayButton.js";
import { reportError } from "./report.js";

import type { NoticeAction } from "./overlay.js";

interface DiagnosticEntry {
  scope: string;
  message: string;
  stack?: string;
  fatal: boolean;
  actions?: NoticeAction[];
}

const diagnostics: DiagnosticEntry[] = [];
let diagnosticHost: HTMLElement | null = null;
let diagnosticList: HTMLElement | null = null;

function ensureDiagnosticHost(): void {
  if (diagnosticHost?.isConnected) {
    return;
  }

  diagnosticHost = document.createElement("div");
  diagnosticHost.id = "spicetify-diagnostics";
  diagnosticHost.setAttribute("role", "alert");
  Object.assign(diagnosticHost.style, {
    position: "fixed",
    inset: "0 auto auto 0",
    zIndex: "2147483647",
    maxWidth: "min(720px, 100vw)",
    padding: "12px 16px",
    background: "#1b1b1f",
    color: "#f5f5f7",
    borderRight: "3px solid #ff4d4f",
    borderBottom: "1px solid #3a3a40",
    font: "13px/1.45 ui-monospace, SFMono-Regular, Menlo, monospace",
    boxShadow: "0 8px 24px rgba(0,0,0,.45)",
    pointerEvents: "auto"
  });

  const title = document.createElement("div");
  title.textContent = "Spicetify runtime diagnostics";
  Object.assign(title.style, { fontWeight: "700", marginBottom: "8px", color: "#ff9c9c" });

  diagnosticList = document.createElement("div");
  Object.assign(diagnosticList.style, { display: "grid", gap: "8px" });

  const close = button("Dismiss", false, "13px", () => {
    diagnosticHost?.remove();
    diagnosticHost = null;
    diagnosticList = null;
  });

  diagnosticHost.append(title, diagnosticList, close);
  document.documentElement.append(diagnosticHost);
}

function renderDiagnostics(): void {
  if (diagnostics.length === 0) {
    diagnosticHost?.remove();
    diagnosticHost = null;
    diagnosticList = null;
    return;
  }

  ensureDiagnosticHost();
  if (!diagnosticList) {
    return;
  }

  diagnosticList.replaceChildren(
    ...diagnostics.map((entry) => {
      const item = document.createElement("div");
      const heading = document.createElement("strong");
      heading.textContent = entry.scope + (entry.fatal ? " (fatal)" : "") + ": ";
      const message = document.createElement("span");
      message.textContent = entry.message;
      item.append(heading, message);

      for (const action of entry.actions ?? []) {
        const rendered = button(action.label, action.primary === true, "12px", action.onClick);
        rendered.style.marginLeft = "8px";
        item.append(rendered);
      }

      if (entry.stack) {
        const details = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = "stack";
        const pre = document.createElement("pre");
        pre.textContent = entry.stack;
        Object.assign(pre.style, { whiteSpace: "pre-wrap", margin: "4px 0 0" });
        details.append(summary, pre);
        item.append(details);
      }

      return item;
    })
  );
}

export function clearDiagnostic(scope: string): void {
  let removed = false;

  for (let index = diagnostics.length - 1; index >= 0; index--) {
    if (diagnostics[index]?.scope === scope) {
      diagnostics.splice(index, 1);
      removed = true;
    }
  }

  if (removed) {
    renderDiagnostics();
  }
}

export function showDiagnostic(
  scope: string,
  error: unknown,
  options: { fatal?: boolean; actions?: NoticeAction[] } = {}
): void {
  const failure = error instanceof Error ? error : new Error(String(error));
  const fatal = options.fatal === true;
  const diagnosticActions = options.actions ?? [];
  const entry: DiagnosticEntry = {
    scope,
    message: failure.message,
    fatal,
    ...(diagnosticActions.length === 0 ? {} : { actions: diagnosticActions }),
    ...(failure.stack === undefined ? {} : { stack: failure.stack })
  };

  const existing = diagnostics.findIndex((candidate) => candidate.scope === scope);
  if (existing === -1) {
    diagnostics.push(entry);
  } else {
    diagnostics[existing] = entry;
  }

  reportError(scope, error, "diagnostic:" + scope);

  if (!fatal) {
    renderDiagnostics();
    return;
  }

  const mount = document.createElement("div");
  Object.assign(mount.style, {
    position: "fixed",
    inset: "0",
    zIndex: "2147483647",
    display: "grid",
    placeItems: "center",
    padding: "32px",
    background: "#121214",
    color: "#f5f5f7",
    font: "14px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace"
  });

  const panel = document.createElement("div");
  Object.assign(panel.style, { maxWidth: "760px" });
  const title = document.createElement("h1");
  title.textContent = "Spotify could not start with Spicetify";
  Object.assign(title.style, { fontSize: "20px", margin: "0 0 12px", color: "#ff9c9c" });
  const message = document.createElement("p");
  message.textContent = scope + ": " + failure.message;
  const hint = document.createElement("p");
  hint.textContent =
    "The original client files are untouched. Fix the named module or patch, then reload. Diagnostics were written to the console and to the internal health registry.";
  Object.assign(hint.style, { color: "#b8b8c0" });
  const actions = document.createElement("div");
  Object.assign(actions.style, { display: "flex", gap: "8px", marginTop: "16px" });

  for (const action of options.actions ?? []) {
    const rendered = button(action.label, action.primary === true, "14px", action.onClick);
    rendered.style.padding = "8px 16px";
    rendered.style.borderRadius = "6px";
    actions.append(rendered);
  }

  const retry = button("Reload", (options.actions?.length ?? 0) === 0, "14px", () =>
    document.location.reload()
  );
  retry.style.padding = "8px 16px";
  retry.style.borderRadius = "6px";
  actions.append(retry);

  panel.append(title, message, hint, actions);
  mount.append(panel);
  document.documentElement.replaceChildren(mount);
}
