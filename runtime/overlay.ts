import { button } from "./overlayButton.js";

export type NoticeLevel = "info" | "warning" | "error";

export interface NoticeAction {
  label: string;
  onClick: () => void;
  primary?: boolean;
}

export interface NoticeOptions {
  id: string;
  message: string;
  actions?: NoticeAction[];
  level?: NoticeLevel;
}

export interface ModalAction {
  label: string;
  onClick: () => void;
  primary?: boolean;
}

export interface ModalOptions {
  title: string;
  message: string;
  actions: ModalAction[];
}

const levelColors: Record<NoticeLevel, string> = {
  info: "#4da3ff",
  warning: "#ffb020",
  error: "#ff4d4f"
};

const notices = new Map<string, NoticeOptions>();
let noticeHost: HTMLElement | null = null;
let modalOverlay: HTMLElement | null = null;
let previousFocus: HTMLElement | null = null;

function noticeElement(notice: NoticeOptions): HTMLElement {
  const element = document.createElement("div");
  element.setAttribute("role", "status");
  Object.assign(element.style, {
    pointerEvents: "auto",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 14px",
    borderRadius: "8px",
    background: "var(--spice-card, #1b1b1f)",
    border: "1px solid rgba(255,255,255,.15)",
    borderLeft: "3px solid " + levelColors[notice.level ?? "info"],
    boxShadow: "0 8px 24px rgba(0,0,0,.45)",
    color: "var(--spice-text, #f5f5f7)",
    font: "13px/1.45 system-ui, sans-serif"
  });

  const message = document.createElement("span");
  message.textContent = notice.message;
  message.style.flex = "1";
  element.append(message);

  for (const action of notice.actions ?? []) {
    element.append(button(action.label, action.primary === true, "12px", action.onClick));
  }

  return element;
}

function ensureNoticeHost(): HTMLElement {
  if (noticeHost?.isConnected) {
    return noticeHost;
  }

  noticeHost = document.createElement("div");
  noticeHost.id = "spicetify-notices";
  noticeHost.setAttribute("aria-live", "polite");
  Object.assign(noticeHost.style, {
    position: "fixed",
    top: "64px",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: "2147483646",
    display: "grid",
    gap: "8px",
    width: "min(720px, calc(100vw - 32px))",
    pointerEvents: "none"
  });
  document.documentElement.append(noticeHost);
  return noticeHost;
}

function renderNotices(): void {
  if (notices.size === 0) {
    noticeHost?.remove();
    noticeHost = null;
    return;
  }

  const host = ensureNoticeHost();
  host.replaceChildren(...[...notices.values()].map(noticeElement));
}

export function showNotice(options: NoticeOptions): void {
  notices.set(options.id, options);
  renderNotices();
}

export function dismissNotice(id: string): void {
  if (notices.delete(id)) {
    renderNotices();
  }
}

export function showModal(options: ModalOptions): void {
  if (modalOverlay) {
    modalOverlay.remove();
  } else {
    previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }

  const overlay = document.createElement("div");
  overlay.id = "spicetify-modal";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "spicetify-modal-title");
  overlay.setAttribute("aria-describedby", "spicetify-modal-message");
  Object.assign(overlay.style, {
    position: "fixed",
    inset: "0",
    zIndex: "2147483646",
    display: "grid",
    placeItems: "center",
    padding: "24px",
    background: "rgba(0,0,0,.55)"
  });

  const panel = document.createElement("div");
  Object.assign(panel.style, {
    width: "100%",
    maxWidth: "520px",
    padding: "20px",
    borderRadius: "10px",
    background: "var(--spice-card, #1b1b1f)",
    border: "1px solid rgba(255,255,255,.15)",
    boxShadow: "0 24px 64px rgba(0,0,0,.55)",
    color: "var(--spice-text, #f5f5f7)",
    font: "14px/1.5 system-ui, sans-serif"
  });

  const title = document.createElement("h2");
  title.id = "spicetify-modal-title";
  title.textContent = options.title;
  Object.assign(title.style, { margin: "0 0 8px", fontSize: "18px", lineHeight: "1.3" });

  const message = document.createElement("p");
  message.id = "spicetify-modal-message";
  message.textContent = options.message;
  Object.assign(message.style, {
    margin: "0 0 18px",
    color: "var(--spice-subtext, #b8b8c0)"
  });

  const actions = document.createElement("div");
  Object.assign(actions.style, { display: "flex", justifyContent: "flex-end", gap: "8px" });
  const primary: HTMLButtonElement[] = [];

  for (const action of options.actions) {
    const element = button(action.label, action.primary === true, "13px", action.onClick);
    if (action.primary === true) {
      primary.push(element);
    }
    actions.append(element);
  }

  panel.append(title, message, actions);
  overlay.append(panel);
  document.documentElement.append(overlay);
  modalOverlay = overlay;
  (primary[0] ?? actions.querySelector("button"))?.focus();
}

export function closeModal(): void {
  if (!modalOverlay) {
    return;
  }

  modalOverlay.remove();
  modalOverlay = null;
  previousFocus?.focus();
  previousFocus = null;
}

export { clearDiagnostic, showDiagnostic } from "./diagnosticsOverlay.js";
