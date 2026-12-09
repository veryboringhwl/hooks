import {
  getLifecycleAdvice,
  LifecycleAdvice,
  subscribeLifecycleAdvice
} from "../lifecycleAdvice.js";
import { isDaemonOpen, sendRequest } from "../runtime/daemon.js";
import { closeModal, dismissNotice, showModal, showNotice } from "../runtime/overlay.js";

const NOTICE_ID = "lifecycle-advice";

const adviceText: Record<LifecycleAdvice, string> = {
  [LifecycleAdvice.NotNeeded]: "",
  [LifecycleAdvice.ReloadSuggested]: "A reload might be needed to finish applying your changes.",
  [LifecycleAdvice.ReloadNeeded]: "A reload is needed to finish applying your changes.",
  [LifecycleAdvice.RestartNeeded]: "A Spotify restart is needed to finish applying your changes."
};

let installed = false;
let dismissedAdvice: LifecycleAdvice | null = null;

function reload(): void {
  document.location.reload();
}

function later(): void {
  dismissedAdvice = getLifecycleAdvice();
  closeModal();
  dismissNotice(NOTICE_ID);
}

function showManualRestart(): void {
  if (getLifecycleAdvice() !== LifecycleAdvice.RestartNeeded) {
    return;
  }

  showModal({
    title: "Restart required",
    message: "Restart Spotify manually to apply the changed setting.",
    actions: [
      { label: "Reload", onClick: reload, primary: true },
      { label: "Later", onClick: later }
    ]
  });
}

function restart(): void {
  if (!isDaemonOpen()) {
    showManualRestart();
    return;
  }

  void sendRequest("restart", {})
    .then((ok) => {
      if (!ok) {
        showManualRestart();
      }
    })
    .catch(() => showManualRestart());
}

function render(advice: LifecycleAdvice): void {
  if (advice === LifecycleAdvice.NotNeeded) {
    dismissedAdvice = null;
    closeModal();
    dismissNotice(NOTICE_ID);
    return;
  }

  if (dismissedAdvice === advice) {
    return;
  }

  dismissedAdvice = null;

  if (advice === LifecycleAdvice.RestartNeeded) {
    dismissNotice(NOTICE_ID);
    showModal({
      title: "Restart required",
      message: adviceText[advice],
      actions: [
        { label: "Restart", onClick: restart, primary: true },
        { label: "Later", onClick: later }
      ]
    });
    return;
  }

  closeModal();
  showNotice({
    id: NOTICE_ID,
    level: advice === LifecycleAdvice.ReloadSuggested ? "info" : "warning",
    message: adviceText[advice],
    actions: [
      { label: "Reload", onClick: reload, primary: true },
      { label: "Later", onClick: later }
    ]
  });
}

export function installRestartAdvice(): void {
  if (installed) {
    return;
  }

  installed = true;

  const update = (): void => {
    render(getLifecycleAdvice());
  };

  update();
  subscribeLifecycleAdvice(update);
}
