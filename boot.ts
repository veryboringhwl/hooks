import { installTransformGlobal } from "./builtin/globals.js";
import { installNavigationInterceptor } from "./builtin/navigation.js";
import { registerBuiltinPatches } from "./builtin/patches.js";
import {
  loadEnabledCss,
  loadEnabledPatches,
  loadLocalModules,
  startEnabledModules
} from "./engine/loader.js";
import { HOOKS_VERSION, SPOTIFY_VERSION_VALID } from "./env.js";
import { installRestartAdvice } from "./features/restartAdvice.js";
import { getHealthSnapshot, installHealthGlobal } from "./health.js";
import { hasModulePatchBackend } from "./patch.js";
import { refreshClassmap } from "./runtime/classmap.js";
import { showDiagnostic } from "./runtime/overlay.js";
import { reportError } from "./runtime/report.js";
import { measureAsync, yieldToMain } from "./runtime/scheduler.js";
import { resolveSource } from "./runtime/source.js";
import { replaceStylesheetLink } from "./runtime/stylesheets.js";
import { installTimingsGlobal, logTimingsSummary, recordPhase } from "./runtime/timings.js";

function loadScript(url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = url;
    script.async = false;

    const nonce = document.querySelector<HTMLScriptElement>("script[nonce]")?.nonce;
    if (nonce) {
      script.nonce = nonce;
    }

    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener(
      "error",
      () =>
        reject(
          new Error(
            `Failed to load ${url} as a classic script. Spotify may have switched the entry to an ES module.`
          )
        ),
      { once: true }
    );
    document.head.append(script);
  });
}

export async function boot(): Promise<void> {
  const startedAt = performance.now();

  installHealthGlobal();
  installTimingsGlobal();
  installRestartAdvice();

  if (!SPOTIFY_VERSION_VALID) {
    console.warn(
      "[spicetify] Spotify version not found in the user agent; diagnostics are limited"
    );
  }

  registerBuiltinPatches();
  installTransformGlobal();
  installNavigationInterceptor();

  const classmap = await measureAsync("classmap", refreshClassmap);

  const preInit = await measureAsync("preInit", async () => {
    await loadLocalModules();
    await Promise.all([loadEnabledPatches(), loadEnabledCss()]);
  });

  await yieldToMain();

  const init = await measureAsync("init", async () => {
    const resolveStarted = performance.now();
    const [modulesPath, snapshotPath, snapshotCss] = await Promise.all([
      resolveSource("/xpui-modules.js"),
      resolveSource("/xpui-snapshot.js"),
      resolveSource("/xpui-snapshot.css")
    ]);
    recordPhase("init:resolve", performance.now() - resolveStarted, { startedAt: resolveStarted });

    const stylesheet = await replaceStylesheetLink("/xpui-snapshot.css", snapshotCss);
    if (stylesheet === "missing") {
      console.warn("[hooks] xpui-snapshot.css link not found; client styles are untransformed");
    }

    const modulesStarted = performance.now();
    await loadScript(modulesPath);
    recordPhase("init:modules", performance.now() - modulesStarted, { startedAt: modulesStarted });

    if (typeof (globalThis as { __webpack_modules__?: unknown }).__webpack_modules__ !== "object") {
      throw new Error(
        "xpui-modules.js did not define globalThis.__webpack_modules__; the entry is no longer a classic Rspack script"
      );
    }

    const snapshotStarted = performance.now();
    await loadScript(snapshotPath);
    recordPhase("init:snapshot", performance.now() - snapshotStarted, {
      startedAt: snapshotStarted
    });
  });

  await yieldToMain();

  const phases = [
    `classmap ${Math.round(classmap)}ms`,
    `preInit ${Math.round(preInit)}ms`,
    `init ${Math.round(init)}ms`
  ].join(", ");

  const bootstrapMs = performance.now() - startedAt;
  recordPhase("bootstrap", bootstrapMs, { startedAt });
  console.info(
    `[hooks] v${HOOKS_VERSION} bootstrap complete in ${Math.round(bootstrapMs)}ms (${phases})`
  );

  void startEnabledModules()
    .catch((error: unknown) => {
      reportError("Starting modules", error, "modules:start");
    })
    .then(() => {
      const snapshot = getHealthSnapshot();
      const runtime = snapshot.entries.find((entry) => entry.id === "readiness:runtime");

      if (hasModulePatchBackend() && runtime?.status !== "ok") {
        showDiagnostic(
          "webpack runtime",
          new Error(
            `webpack runtime is ${runtime?.status ?? "missing"}; module patches and mappings are inactive`
          ),
          {
            actions: [{ label: "Reload", onClick: () => document.location.reload(), primary: true }]
          }
        );
      }

      const failures = snapshot.entries.filter((entry) => entry.status === "error");

      if (failures.length > 0) {
        console.error(
          `[spicetify] ${failures.length} runtime health error(s): ${failures
            .map((entry) => entry.name)
            .join(", ")}`
        );
      }

      console.info(
        `[spicetify] health ${snapshot.summary.ok} ok, ${snapshot.summary.pending} pending, ` +
          `${snapshot.summary.warn} warnings, ${snapshot.summary.error} errors`
      );
      logTimingsSummary();
    });
}
