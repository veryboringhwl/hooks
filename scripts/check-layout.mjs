import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const HERE = dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const ROOT = resolve(HERE, "..");
const MODULES = resolve(ROOT, "..", "modules");

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === "dist" || entry.name === ".git") continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(path));
    else out.push(path);
  }
  return out;
}

const files = walk(ROOT).filter((path) => path.endsWith(".ts") && !path.endsWith(".d.ts"));
const graph = new Map();
const errors = [];

for (const file of files) {
  const source = readFileSync(file, "utf8");
  const targets = [];
  const add = (specifier, index) => {
    const line = source.slice(0, index).split("\n").length;
    if (specifier.startsWith("/modules/")) {
      errors.push(`${relative(ROOT, file)}:${line} hooks may not import ${specifier}`);
      return;
    }
    if (!specifier.startsWith(".")) return;
    const target = resolve(dirname(file), specifier.split("?")[0]);
    targets.push(target.replace(/\.ts$/, ""));
    if (target.startsWith(MODULES)) {
      errors.push(`${relative(ROOT, file)}:${line} hooks may not import a module ('${specifier}')`);
    }
  };

  for (const match of source.matchAll(/from\s*["']([^"']+)["']/g)) {
    add(match[1], match.index ?? 0);
  }
  for (const match of source.matchAll(/import\s*\(\s*["']([^"']+)["']/g)) {
    add(match[1], match.index ?? 0);
  }
  for (const match of source.matchAll(/\bimport\s*["']([^"']+)["']/g)) {
    add(match[1], match.index ?? 0);
  }
  graph.set(file.replace(/\.ts$/, ""), targets);
}

const state = new Map();
const stack = [];
function visit(node) {
  state.set(node, 1);
  stack.push(node);
  for (const next of graph.get(node) ?? []) {
    const status = state.get(next) ?? 0;
    if (status === 0) visit(next);
    else if (status === 1) {
      errors.push(
        "import cycle: " +
          [...stack.slice(stack.indexOf(next)), next]
            .map((path) => relative(ROOT, path))
            .join(" -> ")
      );
    }
  }
  stack.pop();
  state.set(node, 2);
}
for (const node of graph.keys()) if ((state.get(node) ?? 0) === 0) visit(node);

if (errors.length > 0) {
  console.error("[layout:hooks] failed");
  for (const error of errors) console.error("  - " + error);
  process.exit(1);
}
console.log(`[layout:hooks] ok: ${files.length} files`);
