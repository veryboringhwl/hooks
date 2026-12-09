import { writeFileSync } from "node:fs";
import { join } from "node:path";

const version = process.argv[2] ?? process.env.HOOKS_VERSION;
if (!version) {
  console.error("usage: bun run set-version <version>");
  process.exit(1);
}

writeFileSync(
  join(import.meta.dirname, "..", "version.ts"),
  `/** Written by scripts/set-version.mjs for a release; dev builds use the checked-in value. */\nexport const HOOKS_VERSION = "${version}";\n`
);
console.log("hooks version: " + version);
