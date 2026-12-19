// Reads the source of the design system for the docs site: the example files, the guidance
// files and the Sass partials.

import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { highlight } from "./code.js";

const ROOT = join(import.meta.dirname, "..", "..");

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const titleOf = (id) => { const n = id.split("/")[1].replace(/-/g, " "); return n[0].toUpperCase() + n.slice(1); };

const read = async (path) => { try { return await readFile(join(ROOT, path), "utf8"); } catch { return null; } };
const unescape = (s) => s.replace(/&(quot|amp|lt|gt|#39);/g, (_, e) => ({ quot: '"', amp: "&", lt: "<", gt: ">", "#39": "'" })[e]);

async function walk(dir, ext) {
  const out = [];
  for (const entry of await readdir(join(ROOT, dir), { withFileTypes: true })) {
    if (entry.isDirectory()) out.push(...(await walk(`${dir}/${entry.name}`, ext)));
    else if (entry.name.endsWith(ext)) out.push(`${dir}/${entry.name}`);
  }
  return out.sort();
}

/* ---------- Example files ---------- */

// An example file is a header comment and a list of <section> elements. Each section starts
// and ends at the start of a line, so the file needs no HTML parser.
const SECTION = /^<section((?:\s+[\w-]+(?:="[^"]*")?)*)\s*>/gm;

export function parseExample(html) {
  const header = html.match(/^\s*<!--([\s\S]*?)-->/)?.[1] ?? "";
  const meta = Object.fromEntries([...header.matchAll(/@(\w+)\s+(.+)/g)].map((m) => [m[1], m[2].trim()]));
  const sections = [];
  for (const m of html.matchAll(SECTION)) {
    const data = {};
    for (const [, key, value] of m[1].matchAll(/data-([\w-]+)(?:="([^"]*)")?/g)) data[key.replace(/-(\w)/g, (_, c) => c.toUpperCase())] = unescape(value ?? "");
    const start = m.index + m[0].length;
    const rest = html.slice(start);
    const end = rest.startsWith("</section>") ? 0 : rest.indexOf("\n</section>");
    if (end < 0) throw new Error(`A section has no end: ${m[0].slice(0, 80)}`);
    sections.push({
      name: data.example ?? "", only: !data.example, description: data.description ?? "", stage: data.stage ?? "",
      width: Number(data.width) || 0, bodyClass: data.bodyClass ?? "", height: data.height ?? "",
      styles: (data.styles ?? "").split(",").map((x) => x.trim()).filter(Boolean),
      heading: data.heading ?? "", headingNote: data.headingNote ?? "", page: data.page ?? "", replay: "replay" in data,
      html: rest.slice(0, end),
    });
  }
  return { meta, sections };
}

export function dedent(s) {
  const lines = s.replace(/^\n+|\s+$/g, "").split("\n");
  const n = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
  return lines.map((l) => l.slice(n)).join("\n");
}

/* ---------- Guidance files (a small Markdown subset: h2, paragraphs, lists, tables) ---------- */

// Inline Markdown: `code`, **bold**, and [text](group/name), a link to a page of the site.
// Each page is two folders below the top of the site.
const inline = (s) => esc(s)
  .replace(/`([^`]+)`/g, "<code>$1</code>")
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(/\[([^\]]+)\]\(([\w-]+\/[\w-]+)\)/g, '<a href="../../$2/">$1</a>');

export function parseGuide(md) {
  const out = { data: {}, sections: [] };
  if (!md) return out;
  const fm = md.match(/^---\n([\s\S]*?)\n---\n/);
  if (fm) { for (const [, k, v] of fm[1].matchAll(/^(\w+):\s*(.+)$/gm)) out.data[k] = v.trim(); md = md.slice(fm[0].length); }
  let current = null;
  for (const block of md.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean)) {
    if (block.startsWith("## ")) { current = { title: block.slice(3).trim(), html: "" }; out.sections.push(current); continue; }
    if (!current) continue;
    const lines = block.split("\n");
    if (lines.every((l) => l.startsWith("- "))) current.html += `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;
    else if (lines.every((l) => l.startsWith("|"))) {
      const rows = lines.filter((l) => !/^\|[\s|-]+\|$/.test(l)).map((l) => l.replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim())));
      current.html += `<div class="table-wrap"><table><thead><tr>${rows[0].map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${rows.slice(1).map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    } else current.html += `<p>${inline(lines.join(" "))}</p>`;
  }
  return out;
}

/* ---------- Tokens that a component uses ---------- */

const TOKEN_GROUPS = [["Color", /^--color-/], ["Space", /^--space-/], ["Type", /^--(fs|ff)-/], ["Border", /^--border/], ["Elevation", /^--(elevation|inset-shadow|box-shadow|text-shadow)-/], ["Motion", /^--(transition|ease)-/], ["Layer", /^--z-/], ["Size", /^--(input|button)-/]];

// @partials in the example file names the partials where the name of the file does not.
async function tokensFor(name, sources, named) {
  const partials = named.length ? named : sources.filter((p) => p.endsWith(`/_${name}.scss`) || p.includes(`/${name}s/`));
  const css = (await Promise.all(partials.map((p) => read(p)))).join("\n");
  const local = new Set([...css.matchAll(/^\s*(--[\w-]+)\s*:/gm)].map((m) => m[1]));
  const used = [...new Set([...css.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]))].filter((t) => !local.has(t) && !t.endsWith("-")).sort();
  const groups = TOKEN_GROUPS.map(([label, re]) => [label, used.filter((t) => re.test(t))]).filter(([, list]) => list.length);
  return { partials, groups, total: used.length };
}

// The parts of the page of all tokens: a title, the names that it has, and a sentence.
const ALL_TOKEN_GROUPS = [
  ["Color", /^--color-/, "The hues come first, then the roles. A role points to a step of a hue."],
  ["Type", /^--(base-fs|fs|ff)-?/, "The sizes are in rem, so each is a multiple of the base size."],
  ["Space", /^--space-/, "The number in the name is the size in rem, multiplied by 100."],
  ["Border", /^--border/, ""],
  ["Elevation", /^--(elevation|inset-shadow|box-shadow|text-shadow)-/, ""],
  ["Motion", /^--(ease|transition)-/, ""],
  ["Layer", /^--z-/, "A larger number is nearer to the reader."],
  ["Size", /^--(input|button)-/, "The heights and the border widths that the form elements and the buttons share."],
];

// Facts about the source that the home page gives. Each is counted at build time.
async function measures(sources) {
  const noComments = (css) => css.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, "");
  // A reference to a token is a var() in a file that is not a token file.
  const styles = (await Promise.all(sources.filter((p) => !p.startsWith("src/tokens/")).map((p) => read(p)))).map(noComments).join("\n");
  const css = await readFile(join(ROOT, "dist/configure.css")).catch(() => Buffer.alloc(0));
  return {
    sassFiles: sources.length,
    tokenRefs: (styles.match(/var\(--/g) ?? []).length,
    cssKb: Math.round(gzipSync(css).length / 1024),
  };
}

/* ---------- The pages of the site ---------- */

// Each page has an id, "group/name". A reference page comes from examples/<id>.html, with
// guidance in examples/<id>.md. A text page comes from examples/overview/<name>.md.
// The page template and the home page each read the site in one build. The source is read one
// time for the two. A later build, after a file changes, reads it again.
let site, readAt = 0;
export function loadSite() {
  if (!site || Date.now() - readAt > 3000) { readAt = Date.now(); site = readSite(); }
  return site;
}

async function readSite() {
  const sources = await walk("src", ".scss");
  const guides = new Set(await walk("examples", ".md"));
  const pages = [];
  for (const file of await walk("examples", ".html")) {
    const id = file.replace(/^examples\//, "").replace(/\.html$/, "");
    const [group, name] = id.split("/");
    const { meta, sections } = parseExample(await read(file));
    for (const s of sections) if (!s.only) s.code = await highlight(dedent(s.html));
    const guide = parseGuide(guides.has(`examples/${id}.md`) ? await read(`examples/${id}.md`) : null);
    const named = (meta.partials ?? "").split(",").map((x) => x.trim()).filter(Boolean);
    // A foundation page names its partials and has no "Tokens" part: the page is about the tokens.
    const tokens = group === "foundations" ? { partials: named, groups: [], total: 0 } : await tokensFor(name, sources, named);
    pages.push({ id, group, name, kind: "reference", title: meta.component ?? titleOf(id), summary: meta.summary ?? "", sections, guide, tokens });
  }
  const tokenFile = (await read("dist/configure-tokens.css")) ?? "";
  // A text page can give a count that the build makes: {{tokens}}, {{examples}}, {{pages}}, or
  // the number of pages in a group, such as {{components}}.
  const numbers = {
    tokens: (tokenFile.match(/^\s*--[\w-]+:/gm) ?? []).length,
    examples: pages.reduce((n, p) => n + p.sections.filter((s) => !s.only).length, 0),
    pages: pages.length,
  };
  for (const p of pages) numbers[p.group] = (numbers[p.group] ?? 0) + 1;
  const counted = (md) => md.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in numbers)) throw new Error(`A text page has a count that the build does not make: ${m}`); return numbers[k]; });
  for (const file of [...guides].filter((g) => g.startsWith("examples/overview/"))) {
    const id = file.replace(/^examples\//, "").replace(/\.md$/, "");
    const guide = parseGuide(counted(await read(file)));
    pages.push({ id, group: "overview", name: id.split("/")[1], kind: "text", title: guide.data.title ?? titleOf(id), summary: guide.data.summary ?? "", guide });
  }
  // The page of all tokens. Its list comes from the token file that the build makes from the Sass.
  const all = [...tokenFile.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)].map(([, name, value]) => ({ name, value: value.trim() }));
  const rest = new Set(all);
  const groups = ALL_TOKEN_GROUPS.map(([title, re, note]) => {
    const list = all.filter((t) => re.test(t.name));
    for (const t of list) rest.delete(t);
    return { title, note, list };
  });
  if (rest.size) groups.push({ title: "Components", note: "A token that one component has for its text.", list: [...rest] });
  pages.push({
    id: "foundations/tokens", group: "foundations", name: "tokens", kind: "tokens", title: "All tokens",
    summary: `The ${all.length} tokens of the system and the value of each. The list comes from the Sass each time the site is built.`,
    groups: groups.filter((g) => g.list.length),
  });
  return {
    pages,
    counts: {
      pages: numbers.pages,
      examples: numbers.examples,
      tokens: numbers.tokens,
      // The components and the form elements, which the home page gives as one number.
      parts: (numbers.components ?? 0) + (numbers.forms ?? 0),
      layouts: numbers.layouts ?? 0,
      ...(await measures(sources)),
    },
  };
}
