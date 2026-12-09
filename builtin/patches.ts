import { HOOKS_VERSION } from "../env.js";
import { createSystemPatcher } from "../patch.js";
import { recordPhase } from "../runtime/timings.js";

function mustReplace(
  source: string,
  find: string | RegExp,
  replacement: string,
  label: string
): string {
  const next = source.replace(find as never, replacement as never);

  if (next === source) {
    throw new Error(`hooks/${label}: anchor not found`);
  }

  return next;
}

export function registerBuiltinPatches(): void {
  const patch = createSystemPatcher("hooks");
  const startedAt = performance.now();
  const registered: string[] = [];

  patch.file(
    /^\/xpui-snapshot\.js/,
    "snapshot-async",
    (source) => {
      let result = mustReplace(
        source,
        /([A-Za-z_$][\w$]*\.f\.j=)(function\([A-Za-z_$][\w$,]*\)\{)([\s\S]*?=)([A-Za-z_$][\w$]*\.p\+[A-Za-z_$][\w$]*\.u\([A-Za-z_$][\w$]*\))(,([A-Za-z_$][\w$]*)=Error\(\))/,
        "$1async $2$3await (globalThis.__Internal.__applyChunkTransforms?.($4) ?? $4)$5",
        "snapshot-async:chunk-loader"
      );

      result = mustReplace(
        result,
        /new Promise\(function(\([\w$,]+\)\{var [\w$]+=[\w$]+\.miniCssF\()/,
        "new Promise(async function$1",
        "snapshot-async:css-promise"
      );

      result = mustReplace(
        result,
        /(\.miniCssF\([^)]+\),[\w$]+=)([\w$.]+\+[\w$]+)/,
        "$1await (globalThis.__Internal.__applyChunkTransforms?.($2) ?? $2)",
        "snapshot-async:css-url"
      );

      return result;
    },
    { required: true }
  );
  registered.push("snapshot-async");

  patch.file(/^\/xpui-modules\.js/, "navigation-interceptor", (source) =>
    mustReplace(
      source,
      /(subscribeNavigation\(\{\},([\w$]+)=>{)/g,
      "$1if(globalThis.__Internal.__interceptNavigationUri($2.uri))return;",
      "navigation-interceptor"
    )
  );
  registered.push("navigation-interceptor");

  patch.file(/^\/xpui-modules\.js/, "component-display-names", (source) =>
    mustReplace(
      source,
      /return ([\w$]+)\.displayName=`profiler\(/,
      "$1.toString=arguments[0].toString.bind(arguments[0]);$&",
      "component-display-names"
    )
  );
  registered.push("component-display-names");

  // taken from  v2 check if it actually does anything
  patch.file(/^\/xpui-modules\.js/, "disable-sentry", (source) =>
    mustReplace(source, "/864e5<30", "<0", "disable-sentry")
  );
  registered.push("disable-sentry");

  const versionBadge = `$1 (0,$2.jsx)("div",{children:"Spicetify App: v"+globalThis.__SPICETIFY_APP_VERSION__}),(0,$2.jsx)("div",{children:"Spicetify Hooks: v${HOOKS_VERSION}"}),!!$3&&$4`;

  patch.file(/^\/xpui-desktop-modals\.js/, "version-badge", (source) =>
    mustReplace(
      source,
      /(0,\s*([a-zA-Z_$][\w$]*)\.jsx\)\("div",\s*\{[\s\S]*?\}\),)\s*!!([a-zA-Z_$][\w$]*)\s*&&([\s\S]*?"⎘")/,
      versionBadge,
      "version-badge"
    )
  );
  registered.push("version-badge");

  recordPhase("builtin:patches", performance.now() - startedAt, {
    startedAt,
    detail: { patches: registered }
  });
}
