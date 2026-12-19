// Docs site prototype. Everything here stands in for what the generator will do at build time:
// read examples/, src/ and the guidance files, and write static pages.

const ROOT = "../../";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const text = async (path) => { const r = await fetch(ROOT + path); return r.ok ? r.text() : null; };
const json = async (path) => (await fetch(ROOT + path)).json();
const titleOf = (file) => { const n = file.split("/")[1].replace(".html", "").replace(/-/g, " "); return n[0].toUpperCase() + n.slice(1); };

const ARROW = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5"/></svg>`;
const CHEVRON = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>`;

/* ---------- Example files ---------- */

function parseExample(html) {
  const doc = new DOMParser().parseFromString(`<body>${html}</body>`, "text/html");
  const header = [...doc.body.childNodes].find((n) => n.nodeType === 8)?.textContent ?? "";
  const meta = Object.fromEntries([...header.matchAll(/@(\w+)\s+(.+)/g)].map((m) => [m[1], m[2].trim()]));
  const sections = [...doc.querySelectorAll("section[data-example], section[data-heading]")].map((s) => ({
    name: s.dataset.example ?? "", only: !s.dataset.example, description: s.dataset.description ?? "", stage: s.dataset.stage ?? "", width: Number(s.dataset.width) || 0, bodyClass: s.dataset.bodyClass ?? "", height: s.dataset.height ?? "", styles: (s.dataset.styles ?? "").split(",").map((x) => x.trim()).filter(Boolean), heading: s.dataset.heading ?? "", headingNote: s.dataset.headingNote ?? "", page: s.dataset.page ?? "", replay: "replay" in s.dataset, html: s.innerHTML,
  }));
  return { meta, sections };
}

function dedent(s) {
  const lines = s.replace(/^\n+|\s+$/g, "").split("\n");
  const n = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
  return lines.map((l) => l.slice(n)).join("\n");
}

// Each example is a complete document that loads the whole design system. Nothing from the
// site's frame reaches it, and nothing from the system reaches the frame.
function frameDocument(section) {
  const stage = section.stage;
  const body = stage === "app" ? "padding:1.5rem" : stage === "page" ? "padding:0" : stage === "tall-page" ? "padding:0;height:100vh" : stage === "tall" ? "padding:0;height:100vh;background:#fff" : "padding:1.5rem;background:#fff";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<script src="https://kit.fontawesome.com/ae56b1ba10.js" crossorigin="anonymous"><\/script>
${(section.styles ?? []).filter((u) => /^https:/.test(u)).map((u) => `<link rel="stylesheet" href="${u}">`).join("")}<link rel="stylesheet" href="${ROOT}dist/configure.css">${(section.styles ?? []).filter((u) => !/^https:/.test(u)).map((u) => `<link rel="stylesheet" href="${ROOT}${u}">`).join("")}
<style>html{overflow:hidden}body{margin:0;min-height:0;${body}}</style></head>
<body${section.bodyClass ? ` class="${section.bodyClass}"` : ""}>${section.html.replaceAll('src="assets/', `src="${ROOT}assets/`)}
<script>
document.addEventListener("click", function (e) {
  if (e.target.closest("a[href]")) e.preventDefault();
  var layout = e.target.closest(".filter-layout--drawer"); if (!layout) return;
  var toggle = layout.querySelector(".filter-layout__toggle");
  if (e.target.closest(".filter-layout__toggle")) {
    layout.classList.add("filter-layout--open"); toggle.setAttribute("aria-expanded", "true");
    requestAnimationFrame(function () { requestAnimationFrame(function () { var b = layout.querySelector(".filter-layout__drawer-header button"); if (b) b.focus(); }); });
  } else if (e.target.closest(".filter-layout__overlay, .filter-layout__drawer-header button, .filter-layout__drawer-footer button")) {
    layout.classList.remove("filter-layout--open"); if (toggle) { toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
  }
});
document.addEventListener("submit", function (e) { e.preventDefault(); });
<\/script></body></html>`;
}

// A tooltip opens above its element. An element in the first row of an example
// is close to the top edge of the frame, and the frame cuts the tooltip. A real
// page has room there. Give the frame the same room.
function roomForTooltips(win, body) {
  let need = 0;
  for (const el of body.querySelectorAll("[aria-label]")) {
    const tip = win.getComputedStyle(el, "::before");
    if (tip.position !== "absolute" || tip.pointerEvents !== "none" || !tip.content.startsWith('"')) continue;
    const top = parseFloat(tip.top);
    if (top > el.clientHeight / 2) continue; // opens below
    const pad = tip.boxSizing === "border-box" ? 0 : parseFloat(tip.paddingTop) + parseFloat(tip.paddingBottom);
    const tipTop = el.getBoundingClientRect().top + el.clientTop + top - parseFloat(tip.height) - pad;
    need = Math.max(need, 4 - tipTop);
  }
  if (need > 0) body.style.paddingTop = `${parseFloat(win.getComputedStyle(body).paddingTop) + Math.ceil(need)}px`;
}

// A popover panel opens above its trigger and can be wider than it. In an
// example the trigger is at the top left of the frame, and the frame cuts the
// panel. Give the frame room above and at the start for each panel.
function roomForPopovers(win, body) {
  const EDGE = 16; // --space-100: room for the shadow of the panel
  let top = 0, left = 0, right = 0;
  for (const panel of body.querySelectorAll(".popover__panel")) {
    // The panel of a closed <details> has no box. Open it to measure it.
    const details = panel.closest("details:not([open])");
    if (details) details.open = true;
    const rect = panel.getBoundingClientRect();
    // At rest the panel is lower than when it is open.
    const rest = parseFloat(win.getComputedStyle(panel).translate.split(" ")[1]) || 0;
    if (details) details.open = false;
    top = Math.max(top, EDGE - (rect.top - rest));
    left = Math.max(left, EDGE - rect.left);
    right = Math.max(right, rect.right + EDGE - win.innerWidth);
  }
  const style = win.getComputedStyle(body);
  if (top > 0) body.style.paddingTop = `${parseFloat(style.paddingTop) + Math.ceil(top)}px`;
  if (left > 0) body.style.paddingLeft = `${parseFloat(style.paddingLeft) + Math.ceil(left)}px`;
  if (right > 0) body.style.paddingRight = `${parseFloat(style.paddingRight) + Math.ceil(right)}px`;
}

function mountFrame(section, label) {
  const figure = document.createElement("div");
  figure.className = "frame";
  if (section.stage) figure.dataset.stage = section.stage;
  const iframe = document.createElement("iframe");
  iframe.title = label;
  iframe.loading = "lazy";
  iframe.srcdoc = frameDocument(section);
  const tall = section.stage === "tall" || section.stage === "tall-page";
  // data-height: the height of a tall frame, for a page that fills the screen.
  if (tall && section.height) iframe.style.height = section.height;
  // A tall frame with data-width is a narrow screen, centered: the frame is not made smaller.
  if (tall && section.width) { iframe.style.width = `${section.width}px`; iframe.style.maxWidth = "100%"; iframe.style.margin = "0 auto"; iframe.style.borderInline = "var(--border-width) solid var(--site-rule)"; }
  if (!tall) {
    iframe.addEventListener("load", () => {
      const body = iframe.contentDocument.body;
      // data-width: the frame has the width of a larger screen, so the media
      // queries of that screen apply, and is made smaller to fit the page.
      const fit = () => {
        const height = Math.ceil(body.getBoundingClientRect().height);
        iframe.style.height = `${height}px`;
        if (!section.width) return;
        const scale = Math.min(1, figure.clientWidth / section.width);
        iframe.style.width = `${section.width}px`;
        iframe.style.transformOrigin = "0 0";
        iframe.style.transform = `scale(${scale})`;
        figure.style.height = `${Math.ceil(height * scale)}px`;
        figure.style.overflow = "hidden";
      };
      new ResizeObserver(fit).observe(body);
      if (section.width) new ResizeObserver(fit).observe(figure);
      roomForPopovers(iframe.contentWindow, body);
      roomForTooltips(iframe.contentWindow, body);
      fit();
    });
  }
  figure.append(iframe);
  return figure;
}

/* ---------- Home ---------- */

async function home() {
  const files = await json("examples/index.json");
  const parsed = await Promise.all(files.map(async (f) => parseExample(await text(`examples/${f}`))));

  const count = (id, n) => { const el = document.getElementById(id); if (el) el.textContent = n.toLocaleString("en-US"); };
  count("count-pages", files.length);
  count("count-examples", parsed.reduce((n, p) => n + p.sections.filter((x) => !x.only).length, 0));
  const tokens = await text("dist/configure-tokens.css");
  count("count-tokens", (tokens.match(/^\s*--[\w-]+:/gm) ?? []).length);

  const host = document.getElementById("specimen");
  const [file, name] = host.dataset.example.split("#");
  let section = parsed[files.indexOf(file)]?.sections.find((s) => s.name === name);
  // data-no-selection shows a list with no open record: the example's aria-current is removed.
  if (section && "noSelection" in host.dataset) section = { ...section, html: section.html.replace(/\s+aria-current="[^"]*"/g, "") };
  if (section) host.prepend(mountFrame(section, `Live example: ${titleOf(file)}, ${name}`));
}

/* ---------- Guidance files (a small Markdown subset: h2, paragraphs, lists, tables) ---------- */

const inline = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");

function parseGuide(md) {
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

/* ---------- Reference page ---------- */

const TOKEN_GROUPS = [["Color", /^--color-/], ["Space", /^--space-/], ["Type", /^--(fs|ff)-/], ["Border", /^--border/], ["Elevation", /^--(elevation|inset-shadow|box-shadow|text-shadow)-/], ["Motion", /^--(transition|ease)-/], ["Layer", /^--z-/], ["Size", /^--(input|button)-/]];

// @partials in the example file names the partials where the name of the file does not.
async function tokensFor(name, sources, named = []) {
  const partials = named.length ? named : sources.filter((p) => p.endsWith(`/_${name}.scss`) || p.includes(`/${name}s/`));
  const css = (await Promise.all(partials.map((p) => text(p)))).join("\n");
  const local = new Set([...css.matchAll(/^\s*(--[\w-]+)\s*:/gm)].map((m) => m[1]));
  const used = [...new Set([...css.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]))].filter((t) => !local.has(t) && !t.endsWith("-")).sort();
  const groups = TOKEN_GROUPS.map(([label, re]) => [label, used.filter((t) => re.test(t))]).filter(([, list]) => list.length);
  return { partials, groups, total: used.length };
}

// A component with many partials in one folder shows the folder and a count.
function sourceLine(partials, file) {
  if (!partials.length) return `<code>examples/${file}</code>`;
  const dir = partials[0].slice(0, partials[0].lastIndexOf("/") + 1);
  if (partials.length > 3 && partials.every((p) => p.startsWith(dir))) return `<code>${dir} · ${partials.length} files</code>`;
  if (partials.length === 1) return `<code>${partials[0]}</code>`;
  // Several files: one chip that opens the list, so the header has the same height on each page.
  return `<details class="sources"><summary><code>${partials.length} source files</code></summary><ul>${partials.map((p) => `<li><code>${p}</code></li>`).join("")}</ul></details>`;
}


function sidebar(files, current) {
  const planned = (items) => items.map((i) => `<li><span>${i} <small class="planned">· planned</small></span></li>`).join("");
  const groups = {};
  for (const f of files) (groups[f.split("/")[0]] ??= []).push(f);
  // A foundation page that has a file gets a link. The others stay "planned".
  const foundationFiles = groups.foundations ?? []; delete groups.foundations;
  const foundations = ["Color", "Typography", "Spacing", "Elevation", "Motion"].map((t) => {
    const f = `foundations/${t.toLowerCase()}.html`;
    return foundationFiles.includes(f)
      ? `<li data-name="${t.toLowerCase()}"><a href="component.html?c=${f.replace(".html", "")}"${f === current ? ' aria-current="page"' : ""}>${t}</a></li>`
      : planned([t]);
  }).join("");
  // Integrations are optional parts, so their group is last.
  const live = Object.entries(groups).sort(([a], [b]) => (a === "integrations") - (b === "integrations")).map(([g, list]) => `<h2>${g[0].toUpperCase() + g.slice(1)}</h2><ul>${list.map((f) =>
    `<li data-name="${esc(titleOf(f).toLowerCase())}"><a href="component.html?c=${f.replace(".html", "")}"${f === current ? ' aria-current="page"' : ""}>${esc(titleOf(f))}</a></li>`).join("")}</ul>`).join("");
  return `<summary>Menu ${CHEVRON}</summary><div class="side__inner">
    <label for="filter">Filter the pages</label><input id="filter" type="search" autocomplete="off">
    <p class="side__empty" id="filter-empty" hidden>No page has that name.</p>
    <nav aria-label="Pages">
      <h2>Overview</h2><ul>${planned(["Overview"])}<li data-name="how it is built"><a href="component.html?c=overview/how-it-is-built"${current === "overview/how-it-is-built" ? ' aria-current="page"' : ""}>How it is built</a></li></ul>
      <h2>Foundations</h2><ul>${foundations}</ul>
      ${live}
    </nav></div>`;
}

function wireSidebar(side) {
  const wide = matchMedia("(min-width: 60.01em)");
  const sync = () => { side.open = wide.matches; };
  sync(); wide.addEventListener("change", sync);
  const input = side.querySelector("#filter"), empty = side.querySelector("#filter-empty");
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    for (const ul of side.querySelectorAll("nav ul")) {
      let any = false;
      for (const li of ul.children) {
        const match = !q || (li.dataset.name ?? "").includes(q);
        li.hidden = !match; any ||= match;
        if (match && li.dataset.name) shown++;
      }
      ul.hidden = !any; ul.previousElementSibling.hidden = !any;
    }
    empty.hidden = !q || shown > 0;
  });
}

// A page of text in the Overview group: examples/overview/<name>.md, with a title and a summary in its front matter.
async function textPage(id, files) {
  const side = document.getElementById("side");
  side.innerHTML = sidebar(files, id);
  wireSidebar(side);
  const guide = parseGuide(await text(`examples/${id}.md`));
  document.title = `${guide.data.title} · Configure Design System`;
  const body = document.getElementById("body");
  body.innerHTML = `
    <header class="page__head"><h1>${esc(guide.data.title)}</h1></header>
    <p class="page__summary">${esc(guide.data.summary ?? "")}</p>
    ${guide.sections.map((s) => `<h2 id="${slug(s.title)}">${esc(s.title)}</h2><div class="prose">${s.html}</div>`).join("")}`;
  document.getElementById("toc").innerHTML = `<h2>On this page</h2>${guide.sections.map((s) => `<a href="#${slug(s.title)}">${esc(s.title)}</a>`).join("")}`;
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
}

async function component() {
  const files = await json("examples/index.json");
  const id = new URLSearchParams(location.search).get("c") ?? "";
  if (id === "overview/how-it-is-built") return textPage(id, files);
  const wanted = `${new URLSearchParams(location.search).get("c") ?? "components/button"}.html`;
  const file = files.includes(wanted) ? wanted : "components/button.html";
  const name = file.split("/")[1].replace(".html", "");

  const side = document.getElementById("side");
  side.innerHTML = sidebar(files, file);
  wireSidebar(side);

  const guideFile = file.replace(".html", ".md");
  const [html, guides, sources] = await Promise.all([text(`examples/${file}`), json("examples/guides.json"), json("src/index.json")]);
  const md = guides.includes(guideFile) ? await text(`examples/${guideFile}`) : null;
  // A reference page shows the component as it is. Where it came from (@source) and which apps
  // used it (examples/used-in.json) are history: they stay in the files for the Story pages.
  const { meta, sections } = parseExample(html);
  const guide = parseGuide(md);
  // A foundation page names its partials (@partials) and has no "Tokens" part:
  // the page is about the tokens.
  const foundation = file.startsWith("foundations/");
  const tokens = foundation
    ? { partials: (meta.partials ?? "").split(",").map((x) => x.trim()).filter(Boolean), groups: [], total: 0 }
    : await tokensFor(name, sources, (meta.partials ?? "").split(",").map((x) => x.trim()).filter(Boolean));
  const title = meta.component ?? titleOf(file);
  document.title = `${title} · Configure Design System`;

  const body = document.getElementById("body");
  const part = (t) => guide.sections.find((s) => s.title === t);
  const guidePart = (t) => (part(t) ? `<h2 id="${slug(t)}">${t}</h2><div class="prose">${part(t).html}</div>` : "");

  body.innerHTML = `
    <header class="page__head">
      <h1>${esc(title)}</h1>
      <div class="page__source"><span class="sr-only">Source: </span>${sourceLine(tokens.partials, file)}</div>
    </header>
    <p class="page__summary">${esc(meta.summary ?? "")}</p>
    ${sections[0]?.heading ? "" : `<h2 id="examples">Examples</h2>`}<div id="examples-list"></div>
    ${guidePart("Modifiers")}${guidePart("Exceptions")}${guidePart("Accessibility")}
    ${tokens.total ? `<h2 id="tokens">Tokens</h2><p class="prose">The partials of this component use ${tokens.total} tokens.</p>
      <dl class="tokens">${tokens.groups.map(([label, list]) => `<dt>${label}</dt><dd>${list.map((t) => `<code>${t}</code>`).join("")}</dd>`).join("")}</dl>` : ""}`;

  const list = body.querySelector("#examples-list");
  for (const s of sections) {
    const el = document.createElement("div");
    el.className = "example";
    // data-heading starts a new part of the page before this example.
    // data-page="group/name|Label" adds a link to the page of the component.
    const [pageId, pageLabel] = s.page.split("|");
    // A section with a heading and no example is a part that only points to a different page.
    const seeLink = s.only && pageId ? ` See <a href="component.html?c=${esc(pageId)}">${esc(pageLabel ?? pageId)}</a>.` : "";
    if (s.heading) list.insertAdjacentHTML("beforeend", `<h2 id="${slug(s.heading)}">${esc(s.heading)}</h2>${s.headingNote || seeLink ? `<p class="prose">${esc(s.headingNote)}${seeLink}</p>` : ""}`);
    if (s.only) continue;
    const pageLink = pageId ? ` <a href="component.html?c=${esc(pageId)}">${esc(pageLabel ?? pageId)} page</a>` : "";
    el.innerHTML = `<h3 id="example-${slug(s.name)}">${esc(s.name)}</h3>${s.description || pageLink ? `<p class="example__note">${esc(s.description)}${pageLink}</p>` : ""}`;
    const frame = mountFrame(s, `Live example: ${s.name}`);
    el.append(frame);
    // data-replay adds a button that loads the frame again, so that an
    // animation that runs one time can be seen again.
    if (s.replay) {
      const replay = document.createElement("button");
      replay.type = "button"; replay.className = "action action--quiet action--sm example__replay"; replay.textContent = "Replay";
      replay.addEventListener("click", () => { const f = frame.querySelector("iframe"); f.srcdoc = f.srcdoc; });
      el.querySelector("h3").after(replay);
    }
    const code = dedent(s.html);
    el.insertAdjacentHTML("beforeend", `<details class="code"><summary>${CHEVRON} Code</summary><div class="code__body"><pre tabindex="0"><code>${esc(code)}</code></pre><button class="action action--quiet action--sm" type="button" data-copy>Copy</button></div></details>`);
    el.querySelector("[data-copy]").addEventListener("click", async (e) => {
      await navigator.clipboard.writeText(code);
      e.currentTarget.textContent = "Copied"; const b = e.currentTarget; setTimeout(() => { b.textContent = "Copy"; }, 2000);
    });
    list.append(el);
  }

  const toc = document.getElementById("toc");
  toc.innerHTML = `<h2>On this page</h2>${[...body.querySelectorAll("h2[id], h3[id]")].map((h) => `<a href="#${h.id}"${h.tagName === "H3" ? ' class="sub"' : ""}>${esc(h.textContent)}</a>`).join("")}`;
  // The list of source files closes on a click outside it and on Escape.
  const sourceList = body.querySelector(".sources");
  if (sourceList) {
    document.addEventListener("click", (e) => { if (!sourceList.contains(e.target)) sourceList.open = false; });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && sourceList.open) { sourceList.open = false; sourceList.querySelector("summary").focus(); } });
  }
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
}

({ home, component })[document.body.dataset.page]?.();
