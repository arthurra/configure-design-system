#!/usr/bin/env node
// Token lint: fails when compiled CSS references a custom property that is
// never defined. Run after `npm run build`. No dependencies.
//
// Why this exists: when the semantic text scale was trimmed from 12 to 6 steps
// (2023-09), eight var(--color-text-300 / -600) references broke silently and
// rendered as `unset` for two years. This check would have caught it.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".css")) files.push(p);
  }
})(dist);

const css = files.map((f) => readFileSync(f, "utf8")).join("\n");
const defined = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
// Per-instance hooks set inline by markup (style="--col: 3"), documented as such.
const instanceHooks = new Set(["--col", "--row"]);
const missing = new Map();
for (const m of css.matchAll(/var\(\s*(--[\w-]+)\s*(,)?/g)) {
  const [, name, hasFallback] = m;
  if (!defined.has(name) && !hasFallback && !instanceHooks.has(name)) {
    missing.set(name, (missing.get(name) ?? 0) + 1);
  }
}
if (missing.size) {
  console.error("Undefined custom properties:");
  for (const [name, n] of missing) console.error(`  ${name}  (×${n})`);
  process.exit(1);
}
console.log(`Tokens OK: ${defined.size} custom properties defined, no undefined references in ${files.length} file(s).`);
