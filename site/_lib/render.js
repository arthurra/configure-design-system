// Writes the HTML of the docs site.

import { esc, slug } from "./source.js";

export const ARROW = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5"/></svg>`;
const CHEVRON = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>`;

// Each link is relative, so the site works at any address. `root` is the path from the page
// to the top of the site: "" for the home page, "../../" for a page at group/name/.
export const href = (root, id) => `${root}${id}/`;
export const FIRST_PAGE = "components/button";

export function layout({ root, title, description, main, home = false }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>${description ? `\n  <meta name="description" content="${esc(description)}">` : ""}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@500&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap">
  <link rel="stylesheet" href="${root}dist/configure-tokens.css">
  <link rel="stylesheet" href="${root}site-assets/site.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="bar">
    <a class="bar__name" href="${root || "./"}"${home ? ' aria-current="page"' : ""}>Configure <span>Design System</span></a>
    <search class="search" id="search">
      <label class="sr-only" for="search-input">Search the site</label>
      <input id="search-input" type="search" placeholder="Search" autocomplete="off" spellcheck="false" aria-controls="search-panel">
      <div class="search__panel" id="search-panel" hidden>
        <p class="search__status" id="search-status" role="status"></p>
        <ul class="search__list" id="search-list"></ul>
      </div>
    </search>
  </header>
${main}
  <footer class="foot"${home ? "" : ' style="margin-top: 0"'}>
    <span>Configure Design System</span>
  </footer>
  <script type="module" src="${root}site-assets/site.js"></script>
</body>
</html>
`;
}

/* ---------- Sidebar ---------- */

const FOUNDATIONS = ["color", "typography", "spacing", "elevation", "motion", "tokens"];
// Integrations are optional parts, so their group is last.
const GROUP_LABEL = { overview: "Overview", foundations: "Foundations", components: "Components", forms: "Forms", layouts: "Layouts", utilities: "Utilities", integrations: "Integrations" };
const GROUPS = ["components", "forms", "layouts", "utilities", "integrations"];

export function sidebar(pages, root, current) {
  const item = (p) => `<li data-name="${esc(p.title.toLowerCase())}"><a href="${href(root, p.id)}"${p.id === current ? ' aria-current="page"' : ""}>${esc(p.title)}</a></li>`;
  const inGroup = (g) => pages.filter((p) => p.group === g);
  const foundations = FOUNDATIONS.map((n) => inGroup("foundations").find((p) => p.name === n)).filter(Boolean);
  const group = (g) => (inGroup(g).length ? `<h2>${g[0].toUpperCase() + g.slice(1)}</h2><ul>${inGroup(g).map(item).join("")}</ul>` : "");
  return `<details class="side" id="side" open><summary>Menu ${CHEVRON}</summary><div class="side__inner">
    <label for="filter">Filter the pages</label><input id="filter" type="search" autocomplete="off">
    <p class="side__empty" id="filter-empty" hidden>No page has that name.</p>
    <nav aria-label="Pages">
      <h2>Overview</h2><ul>${inGroup("overview").sort((a, b) => (b.name === "overview") - (a.name === "overview")).map(item).join("")}</ul>
      <h2>Foundations</h2><ul>${foundations.map(item).join("")}</ul>
      ${GROUPS.map(group).join("\n      ")}
    </nav></div></details>`;
}

/* ---------- Live examples ---------- */

// Each example is a complete document that loads the whole design system. Nothing from the
// site's frame reaches it, and nothing from the system reaches the frame. The document is in
// the srcdoc of an iframe, so its addresses are relative to the page that holds the frame.
function frameDocument(section, root) {
  const stage = section.stage;
  const body = stage === "app" ? "padding:1.5rem" : stage === "page" ? "padding:0" : stage === "tall-page" ? "padding:0;height:100vh" : stage === "tall" ? "padding:0;height:100vh;background:#fff" : "padding:1.5rem;background:#fff";
  const sheet = (u) => `<link rel="stylesheet" href="${/^https:/.test(u) ? u : root + u}">`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<script src="https://kit.fontawesome.com/ae56b1ba10.js" crossorigin="anonymous"></script>
${section.styles.filter((u) => /^https:/.test(u)).map(sheet).join("")}<link rel="stylesheet" href="${root}dist/configure.css">${section.styles.filter((u) => !/^https:/.test(u)).map(sheet).join("")}
<style>html{overflow:hidden}body{margin:0;min-height:0;${body}}</style></head>
<body${section.bodyClass ? ` class="${section.bodyClass}"` : ""}>${section.html.replaceAll('src="assets/', `src="${root}assets/`)}
<script src="${root}site-assets/frame.js"></script></body></html>`;
}

export function frame(section, root, label) {
  const tall = section.stage === "tall" || section.stage === "tall-page";
  const attrs = [
    section.stage ? ` data-stage="${section.stage}"` : "",
    section.width ? ` data-width="${section.width}"` : "",
    tall && section.height ? ` data-height="${esc(section.height)}"` : "",
  ].join("");
  return `<div class="frame"${attrs}><iframe title="${esc(label)}" loading="lazy" srcdoc="${esc(frameDocument(section, root))}"></iframe></div>`;
}

/* ---------- Reference page ---------- */

// The repository of the source. Each source chip is a link to its file or folder there.
const REPO = "https://github.com/arthurra/configure-design-system";
const file = (path, text = path) => `<a href="${REPO}/${path.endsWith("/") ? "tree" : "blob"}/main/${path}"><code>${text}</code></a>`;

// A component with many partials in one folder shows the folder and a count.
function sourceLine(partials, id) {
  if (!partials.length) return file(`examples/${id}.html`);
  const dir = partials[0].slice(0, partials[0].lastIndexOf("/") + 1);
  if (partials.length > 3 && partials.every((p) => p.startsWith(dir))) return file(dir, `${dir} · ${partials.length} files`);
  if (partials.length === 1) return file(partials[0]);
  // Several files: one chip that opens the list, so the header has the same height on each page.
  return `<details class="sources"><summary><code>${partials.length} source files</code></summary><ul>${partials.map((p) => `<li>${file(p)}</li>`).join("")}</ul></details>`;
}

function referenceBody(page, root) {
  const toc = [];
  const h2 = (title, id = slug(title)) => { toc.push({ id, title }); return `<h2 id="${id}">${esc(title)}</h2>`; };
  const h3 = (title) => { const id = `example-${slug(title)}`; toc.push({ id, title, sub: true }); return `<h3 id="${id}">${esc(title)}</h3>`; };
  const { sections, guide, tokens } = page;

  let examples = sections[0]?.heading ? "" : h2("Examples");
  examples += `<div id="examples-list">`;
  for (const s of sections) {
    // data-page="group/name|Label" adds a link to the page of the component.
    const [pageId, pageLabel] = s.page.split("|");
    // A section with a heading and no example is a part that only points to a different page.
    const seeLink = s.only && pageId ? ` See <a href="${href(root, pageId)}">${esc(pageLabel ?? pageId)}</a>.` : "";
    // data-heading starts a new part of the page before this example.
    if (s.heading) examples += `${h2(s.heading)}${s.headingNote || seeLink ? `<p class="prose">${esc(s.headingNote)}${seeLink}</p>` : ""}`;
    if (s.only) continue;
    const pageLink = pageId ? ` <a href="${href(root, pageId)}">${esc(pageLabel ?? pageId)} page</a>` : "";
    // data-replay adds a button that loads the frame again, so that an animation that runs one
    // time can be seen again.
    examples += `<div class="example">${h3(s.name)}${s.replay ? `<button class="action action--quiet action--sm example__replay" type="button" data-replay data-pagefind-ignore>Replay</button>` : ""}${s.description || pageLink ? `<p class="example__note">${esc(s.description)}${pageLink}</p>` : ""}
${frame(s, root, `Live example: ${s.name}`)}
<details class="code"><summary data-pagefind-ignore>${CHEVRON} Code</summary><div class="code__body"><pre tabindex="0"><code>${s.code}</code></pre><button class="action action--quiet action--sm" type="button" data-copy data-pagefind-ignore>Copy</button></div></details></div>`;
  }
  examples += `</div>`;

  const part = (t) => { const p = guide.sections.find((x) => x.title === t); return p ? `${h2(t)}<div class="prose">${p.html}</div>` : ""; };
  const guidance = part("Modifiers") + part("Accessibility");
  const tokenPart = tokens.total ? `${h2("Tokens")}<p class="prose">The partials of this component use ${tokens.total} tokens.</p>
      <dl class="tokens">${tokens.groups.map(([label, list]) => `<dt>${label}</dt><dd>${list.map((t) => `<code>${t}</code>`).join("")}</dd>`).join("")}</dl>` : "";

  const body = `<header class="page__head">
      <h1>${esc(page.title)}</h1>
      <div class="page__source" data-pagefind-ignore><span class="sr-only">Source: </span>${sourceLine(tokens.partials, page.id)}</div>
    </header>
    <p class="page__summary">${esc(page.summary)}</p>
    ${examples}
    ${guidance}
    ${tokenPart}`;
  return { body, toc };
}

function textBody(page) {
  const toc = page.guide.sections.map((s) => ({ id: slug(s.title), title: s.title }));
  const body = `<header class="page__head"><h1>${esc(page.title)}</h1></header>
    <p class="page__summary">${esc(page.summary)}</p>
    ${page.guide.sections.map((s) => `<h2 id="${slug(s.title)}">${esc(s.title)}</h2><div class="prose">${s.html}</div>`).join("\n    ")}`;
  return { body, toc };
}

// The page of all tokens. A color has a swatch, and a size in rem has its size in pixels.
function tokensBody(page) {
  const toc = [];
  const px = (v) => (/^-?[\d.]+rem$/.test(v) ? ` <span class="token-note">${parseFloat(v) * 16}px</span>` : "");
  const table = (list, color) => `<div class="table-wrap"><table class="token-table"><thead><tr><th scope="col">Token</th><th scope="col">Value</th></tr></thead><tbody>${list.map((t) =>
    `<tr><td><code>${esc(t.name)}</code></td><td class="token-value">${color ? `<span class="swatch" style="background: var(${t.name})"></span>` : ""}<code>${esc(t.value)}</code>${px(t.value)}</td></tr>`).join("")}</tbody></table></div>`;
  let body = `<header class="page__head"><h1>${esc(page.title)}</h1></header>
    <p class="page__summary">${esc(page.summary)}</p>`;
  for (const g of page.groups) {
    toc.push({ id: slug(g.title), title: g.title });
    body += `\n    <h2 id="${slug(g.title)}">${esc(g.title)}</h2>${g.note ? `<p class="prose">${esc(g.note)}</p>` : ""}`;
    if (g.title !== "Color") { body += table(g.list, false); continue; }
    // One table for each hue and each role.
    const families = new Map();
    for (const t of g.list) { const f = t.name.split("-")[3]; if (!families.has(f)) families.set(f, []); families.get(f).push(t); }
    for (const [f, list] of families) {
      const title = f[0].toUpperCase() + f.slice(1);
      toc.push({ id: `color-${f}`, title, sub: true });
      body += `<h3 id="color-${f}">${title}</h3>${table(list, true)}`;
    }
  }
  return { body, toc };
}

export function docPage(page, pages) {
  const root = "../../";
  const { body, toc } = page.kind === "text" ? textBody(page) : page.kind === "tokens" ? tokensBody(page) : referenceBody(page, root);
  const main = `  <div class="docs">
    ${sidebar(pages, root, page.id)}
    <main class="page" id="main">
      <div class="page__body" id="body" data-pagefind-body data-pagefind-meta="group:${GROUP_LABEL[page.group] ?? page.group}">
    ${body}
      </div>
      <nav class="page__toc" id="toc" aria-label="On this page"><h2>On this page</h2>${toc.map((t) => `<a href="#${t.id}"${t.sub ? ' class="sub"' : ""}>${esc(t.title)}</a>`).join("")}</nav>
    </main>
  </div>`;
  return layout({ root, title: `${page.title} · Configure Design System`, description: page.summary, main });
}
