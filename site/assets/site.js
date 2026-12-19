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
