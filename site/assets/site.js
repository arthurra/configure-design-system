// The browser script of the docs site. The pages are complete without it. It gives each live
// example its height, and runs the page filter, the Copy and Replay buttons and the list of
// source files.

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

// The frame of an example is in the page already, with its document in srcdoc.
function fitFrame(figure) {
  const iframe = figure.querySelector("iframe");
  const stage = figure.dataset.stage ?? "";
  const width = Number(figure.dataset.width) || 0;
  const tall = stage === "tall" || stage === "tall-page";
  // data-height: the height of a tall frame, for a page that fills the screen.
  if (tall && figure.dataset.height) iframe.style.height = figure.dataset.height;
  // A tall frame with data-width is a narrow screen, centered: the frame is not made smaller.
  if (tall && width) { iframe.style.width = `${width}px`; iframe.style.maxWidth = "100%"; iframe.style.margin = "0 auto"; iframe.style.borderInline = "var(--border-width) solid var(--site-rule)"; }
  if (tall) return;
  const seen = new WeakSet();
  const ready = () => {
    const doc = iframe.contentDocument;
    if (!doc || !doc.body || !doc.body.childElementCount || seen.has(doc)) return;
    seen.add(doc);
    const body = doc.body;
    // data-width: the frame has the width of a larger screen, so the media queries of that
    // screen apply, and is made smaller to fit the page.
    const fit = () => {
      const height = Math.ceil(body.getBoundingClientRect().height);
      iframe.style.height = `${height}px`;
      if (!width) return;
      const scale = Math.min(1, figure.clientWidth / width);
      iframe.style.width = `${width}px`;
      iframe.style.transformOrigin = "0 0";
      iframe.style.transform = `scale(${scale})`;
      figure.style.height = `${Math.ceil(height * scale)}px`;
      figure.style.overflow = "hidden";
    };
    new ResizeObserver(fit).observe(body);
    if (width) new ResizeObserver(fit).observe(figure);
    roomForPopovers(iframe.contentWindow, body);
    roomForTooltips(iframe.contentWindow, body);
    fit();
  };
  iframe.addEventListener("load", ready);
  // A frame that loaded before this script ran.
  if (iframe.contentDocument?.readyState === "complete") ready();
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

for (const figure of document.querySelectorAll(".frame")) fitFrame(figure);

const side = document.getElementById("side");
if (side) wireSidebar(side);

for (const example of document.querySelectorAll(".example")) {
  const copy = example.querySelector("[data-copy]");
  copy?.addEventListener("click", async () => {
    await navigator.clipboard.writeText(example.querySelector("pre code").textContent);
    copy.textContent = "Copied"; setTimeout(() => { copy.textContent = "Copy"; }, 2000);
  });
  // Replay loads the frame again, so that an animation that runs one time can be seen again.
  example.querySelector("[data-replay]")?.addEventListener("click", () => { const f = example.querySelector("iframe"); f.srcdoc = f.srcdoc; });
}

// The list of source files closes on a click outside it and on Escape.
const sourceList = document.querySelector(".sources");
if (sourceList) {
  document.addEventListener("click", (e) => { if (!sourceList.contains(e.target)) sourceList.open = false; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && sourceList.open) { sourceList.open = false; sourceList.querySelector("summary").focus(); } });
}

/* ---------- Search ---------- */

// Pagefind makes the index when the site is built. Its script loads the first time that the
// field gets the focus, so a page that is only read does not load it.
const search = document.getElementById("search");
if (search) {
  const input = search.querySelector("input"), panel = search.querySelector(".search__panel");
  const status = search.querySelector(".search__status"), list = search.querySelector(".search__list");
  const escapeHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let engine = null, turn = 0;
  const load = () => (engine ??= import(new URL("../pagefind/pagefind.js", import.meta.url).href).then(async (p) => { await p.init(); return p; }));
  const close = () => { panel.hidden = true; };

  async function run() {
    const q = input.value.trim(), mine = ++turn;
    if (!q) { list.innerHTML = ""; status.textContent = ""; return close(); }
    let found;
    try { found = await (await load()).debouncedSearch(q, {}, 150); } catch { status.textContent = "Search is not available."; list.innerHTML = ""; panel.hidden = false; return; }
    // A null result is a search that a newer one replaced.
    if (found === null || mine !== turn) return;
    const results = await Promise.all(found.results.slice(0, 8).map((r) => r.data()));
    if (mine !== turn) return;
    const n = found.results.length;
    status.textContent = n === 0 ? `No page has "${q}".` : n === 1 ? "1 page" : n > 8 ? `${n} pages. The first 8 are shown.` : `${n} pages`;
    // The excerpt is HTML from Pagefind: text that is already escaped, with <mark> on the words.
    list.innerHTML = results.map((r) => `<li><a href="${escapeHtml(r.url)}"><span class="search__title">${escapeHtml(r.meta.title ?? "")}</span><span class="search__group">${escapeHtml(r.meta.group ?? "")}</span><span class="search__excerpt">${r.excerpt}</span></a></li>`).join("");
    panel.hidden = false;
  }

  input.addEventListener("focus", () => { load().catch(() => {}); if (input.value.trim() && list.children.length) panel.hidden = false; });
  input.addEventListener("input", run);
  // The Down and Up keys move in the results. Escape closes the list.
  search.addEventListener("keydown", (e) => {
    const links = [...list.querySelectorAll("a")], at = links.indexOf(document.activeElement);
    if (e.key === "Escape" && !panel.hidden) { close(); input.focus(); e.preventDefault(); }
    else if (e.key === "ArrowDown" && links.length && !panel.hidden) { links[Math.min(at + 1, links.length - 1)].focus(); e.preventDefault(); }
    else if (e.key === "ArrowUp" && at >= 0) { (at === 0 ? input : links[at - 1]).focus(); e.preventDefault(); }
  });
  document.addEventListener("click", (e) => { if (!search.contains(e.target)) close(); });
  search.addEventListener("focusout", (e) => { if (e.relatedTarget && !search.contains(e.relatedTarget)) close(); });
}

// The screens of an app on the home page. The strip scrolls with no script. The script adds
// the two buttons, and the name and the number of the screen in view.
for (const shots of document.querySelectorAll(".shots")) {
  const track = shots.querySelector(".shots__track"), slides = [...track.children];
  const status = shots.querySelector(".shots__status"), buttons = shots.querySelector(".shots__buttons");
  const [prev, next] = buttons.querySelectorAll("button");
  if (slides.length < 2) continue;
  let at = -1;
  const show = () => {
    const i = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / (slides[1].offsetLeft - slides[0].offsetLeft))));
    if (i === at) return;
    at = i;
    status.textContent = `${slides[i].dataset.name} · ${i + 1} of ${slides.length}`;
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
  };
  const go = (step) => { const to = slides[at + step]; if (to) track.scrollTo({ left: to.offsetLeft - slides[0].offsetLeft }); };
  buttons.hidden = false;
  buttons.addEventListener("click", (e) => { const b = e.target.closest("[data-shots]"); if (b) go(Number(b.dataset.shots)); });
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { go(1); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { go(-1); e.preventDefault(); }
  });
  track.addEventListener("scroll", show, { passive: true });
  show();
}

// A table that is wider than its column scrolls sideways. The keyboard can then reach it:
// the wrapper gets the focus only while it scrolls.
const wraps = document.querySelectorAll(".table-wrap");
if (wraps.length) {
  const set = (w) => {
    if (w.scrollWidth > w.clientWidth + 1) { w.tabIndex = 0; w.setAttribute("role", "region"); w.setAttribute("aria-label", "Table. Scroll sideways to see all columns."); }
    else { w.removeAttribute("tabindex"); w.removeAttribute("role"); w.removeAttribute("aria-label"); }
  };
  const watch = new ResizeObserver((entries) => entries.forEach((e) => set(e.target)));
  wraps.forEach((w) => { set(w); watch.observe(w); });
}
