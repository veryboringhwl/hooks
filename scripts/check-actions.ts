import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { DAEMON_ACTIONS } from "../runtime/actions.ts";

const here = dirname(fileURLToPath(import.meta.url));
const protocolPath = join(
  here,
  "..",
  "..",
  "app",
  "crates",
  "spicetify",
  "src",
  "commands",
  "protocol.rs"
);

let source: string;

try {
  source = await readFile(protocolPath, "utf8");
} catch {
  console.warn("[actions] app submodule not checked out; skipped the Rust protocol comparison");
  process.exit(0);
}

const table = /const ACTIONS:\s*&\[\(&str, \w+\)\]\s*=\s*&\[([\s\S]*?)\];/.exec(source);
if (!table?.[1]) {
  console.error("[actions] could not find the ACTIONS table in", protocolPath);
  process.exit(1);
}

const rustActions = [...table[1].matchAll(/\(\s*"([a-z-]+)"\s*,/g)].map((match) => match[1]);
const renderer = new Set<string>(DAEMON_ACTIONS);
const rust = new Set(rustActions);

const missing = [...rust].filter((action) => !renderer.has(action));
const extra = [...renderer].filter((action) => !rust.has(action));

if (missing.length > 0 || extra.length > 0) {
  if (missing.length > 0) {
    console.error(
      "[actions] Rust actions missing from hooks/runtime/actions.ts:",
      missing.join(", ")
    );
  }
  if (extra.length > 0) {
    console.error(
      "[actions] hooks/runtime/actions.ts actions missing from Rust:",
      extra.join(", ")
    );
  }
  process.exit(1);
}

console.log("[actions] daemon protocol matches the Rust table");
