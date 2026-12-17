#!/usr/bin/env node
// Checks the reference copy against the rules in docs/writing.md that a script can count.
//
//   node scripts/check-prose.mjs                 every reference file
//   node scripts/check-prose.mjs examples/components/tabs.html docs/conventions.md
//
// It reads Markdown files and the @summary and data-description text of the example files.
// It finds: long sentences, long paragraphs, contractions, semicolons, Latin abbreviations and
// the words in the "Words to replace" table. It cannot find the passive voice, the "-ing" form
// or a word that is not approved, so a clean result does not mean that the text obeys every rule.
// The welcome page and the Story section use the everyday voice. Do not give them to this script.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const MAX_WORDS = 25; // A description. A procedure has a limit of 20, and the script cannot tell the two apart.
const MAX_SENTENCES = 6;

const REPLACE = [
  [/\bensur(e|es|ed)\b/i, "make sure"],
  [/\bprovid(e|es|ed)\b/i, "give"],
  [/\ballow(s|ed)?\b/i, "let"],
  [/\bshould\b/i, "must"],
  [/\b(?<![A-Z]\w* )may\b/, "can"], // lower case only: May is a month
  [/\bneeds? to\b/i, "is necessary"],
  [/\b(displays|displayed|to display)\b/i, "show"],
  [/\bstates? that\b/i, "tell"],
];
const LATIN = /\b(e\.g\.|i\.e\.|etc\.?|viz\.|via|vs\.?|per se)(?=\W|$)/i;
const CONTRACTION = /\b\w+(n't|'re|'ve|'ll|'d)\b|\b(it|that|there|here|what|let)'s\b/i;

function walk(dir, test, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, test, out);
    else if (test(p)) out.push(p);
  }
  return out;
}

// One unit of text with the line it starts on. `para` is false for a table cell, a list item or an attribute.
function unitsOfMarkdown(text) {
  const units = [];
  let fence = false, para = null, front = false;
  const flush = () => { if (para) units.push(para); para = null; };
  text.split("\n").forEach((line, i) => {
    const n = i + 1;
    if (n === 1 && line === "---") { front = true; return; }
    if (front) { if (line === "---") front = false; return; }
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; flush(); return; }
    if (fence) return;
    if (/^\s*#/.test(line) || /^\s*$/.test(line) || /^\s*>/.test(line)) { flush(); return; }
    if (/^\s*\|/.test(line)) {
      flush();
      if (/^\s*\|[\s:|-]+\|\s*$/.test(line)) return;
      for (const cell of line.split("|").slice(1, -1)) if (cell.trim()) units.push({ line: n, text: cell.trim(), para: false });
      return;
    }
    const item = line.match(/^\s*(?:[-*]|\d+\.)\s+(.*)$/);
    if (item) { flush(); units.push({ line: n, text: item[1], para: false }); return; }
    if (para) para.text += " " + line.trim(); else para = { line: n, text: line.trim(), para: true };
  });
  flush();
  return units;
}

function unitsOfExample(text) {
  const units = [];
  const lineOf = (index) => text.slice(0, index).split("\n").length;
  for (const m of text.matchAll(/@summary\s+(.+)/g)) units.push({ line: lineOf(m.index), text: m[1].trim(), para: true });
  for (const m of text.matchAll(/data-description="([^"]*)"/g)) units.push({ line: lineOf(m.index), text: m[1], para: true });
  return units;
}

// Code, quoted text, text in parentheses and words with hyphens each count as one word.
const fold = (s) => s
  .replace(/`[^`]*`/g, "CODE")
  .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
  .replace(/<[^>]+>/g, "CODE")
  .replace(/"[^"]*"|“[^”]*”/g, "QUOTE")
  .replace(/\([^()]*\)/g, "PAREN")
  .replace(/\*\*|__|\*/g, "");

const sentencesOf = (s) => s.split(/(?<=[.!?:])\s+(?=[A-Z"“`(]|CODE|QUOTE|PAREN)/).map((x) => x.trim()).filter(Boolean);
const wordsOf = (s) => s.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w));

function check(unit) {
  const found = [];
  const prose = unit.text.replace(/`[^`]*`/g, "CODE").replace(/<[^>]+>/g, "CODE").replace(/"[^"]*"|“[^”]*”/g, "QUOTE");
  const sentences = sentencesOf(fold(unit.text));
  for (const s of sentences) {
    const n = wordsOf(s).length;
    if (n > MAX_WORDS) found.push(`${n} words in one sentence (the maximum is ${MAX_WORDS}): "${s.slice(0, 60)}…"`);
  }
  if (unit.para && sentences.length > MAX_SENTENCES) found.push(`${sentences.length} sentences in one paragraph (the maximum is ${MAX_SENTENCES})`);
  if (/;/.test(prose.replace(/&\w+;/g, ""))) found.push("semicolon");
  const c = prose.match(CONTRACTION);
  if (c) found.push(`contraction "${c[0]}"`);
  const l = prose.match(LATIN);
  if (l) found.push(`Latin abbreviation "${l[0]}"`);
  for (const [re, use] of REPLACE) {
    const m = prose.match(re);
    if (m) found.push(`"${m[0]}": write "${use}"`);
  }
  return found;
}

const args = process.argv.slice(2);
const files = args.length
  ? args.map((a) => join(process.cwd(), a))
  : [join(root, "docs", "conventions.md"), join(root, "docs", "site-design.md"), ...walk(join(root, "examples"), (p) => /\.(html|md)$/.test(p))];

let total = 0, withFindings = 0;
for (const file of files) {
  const text = readFileSync(file, "utf8");
  const units = file.endsWith(".html") ? unitsOfExample(text) : unitsOfMarkdown(text);
  const lines = units.flatMap((u) => check(u).map((f) => `  ${u.line}: ${f}`));
  if (lines.length) { withFindings++; total += lines.length; console.log(`${relative(root, file)}\n${lines.join("\n")}`); }
}
console.log(total ? `\n${total} finding(s) in ${withFindings} of ${files.length} file(s).` : `Prose OK: ${files.length} file(s).`);
process.exit(total ? 1 : 0);
