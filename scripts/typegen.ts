import { mkdir } from "node:fs/promises";
import { join } from "node:path";

import { evaluate } from "../tools/cdp.js";

const localAppData = process.env.LOCALAPPDATA;
if (!localAppData) {
  throw new Error("LOCALAPPDATA is required to install the development type generator");
}

const hooksRoot = join(localAppData, "Spicetify", "hooks");
const outdir = join(hooksRoot, "devtools", "type");
await mkdir(outdir, { recursive: true });

const built = await Bun.build({
  entrypoints: [join(import.meta.dir, "..", "tools", "type", "index.ts")],
  outdir,
  target: "browser",
  format: "esm",
  naming: "index.js",
  sourcemap: "inline"
});

if (!built.success) {
  for (const log of built.logs) {
    console.error(String(log));
  }
  throw new Error("type generator build failed");
}

const expression = `(async () => {
  const module = await import("/hooks/devtools/type/index.js?t=" + Date.now());
  const platform = globalThis.__Internal?.__Platform;
  if (!platform) throw new Error("Platform is not available; is the client booted?");
  return module.generatePlatformTypes(platform).output;
})()`;

const output = await evaluate(expression);
if (typeof output !== "string") {
  throw new Error("type generator returned " + typeof output);
}

const target = join(import.meta.dir, "..", "PlatformAutoGen.d.ts");
await Bun.write(target, output);
console.log("[typegen] wrote " + output.length + " bytes to " + target);
