import { spawnSync } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const mode = process.argv[2] ?? "test";
const outDir =
  mode === "release" ? join(import.meta.dirname, "..", "dist") : join(spicetifyDir(), "hooks");
const tsc = join(import.meta.dirname, "..", "node_modules", "typescript", "bin", "tsc");

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const result = spawnSync(process.execPath, [tsc, "--outDir", outDir], {
  stdio: "inherit"
});

if (result.error) {
  throw result.error;
}

process.exit(result.status ?? 1);

function spicetifyDir() {
  const bin = process.platform === "win32" ? "spicetify.exe" : "spicetify";
  const result = spawnSync(bin, ["config", "spicetify-dir"], { encoding: "utf8" });

  if (result.error || result.status !== 0) {
    const reason =
      result.error?.message ??
      `exit code ${String(result.status)}${result.signal ? ` (${result.signal})` : ""}`;
    throw new Error(
      `failed to resolve the Spicetify directory with ` +
        `\`${bin} config spicetify-dir\`: ${reason}. Is Spicetify installed and on PATH?`
    );
  }

  const dir = result.stdout.trim();
  if (!dir) {
    throw new Error(`\`${bin} config spicetify-dir\` returned an empty path`);
  }

  return dir;
}
