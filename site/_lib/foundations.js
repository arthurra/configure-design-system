// The panel of foundations on the home page: color, type, space and elevation in one frame.
// Each strip is made from the token file and the typography example at build time,
// so the panel changes when a token changes.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const HUES = ["gray", "blue", "green", "yellow", "orange", "red", "purple"];

const STYLE = `
  /* For this panel only. These rules are not in the system. */
  .found { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 3fr) minmax(0, 4fr); gap: var(--space-200) var(--space-300); }
  .found__part { display: grid; align-content: start; gap: var(--space-100); min-width: 0; }
  .found__part--wide { grid-column: 1 / -1; }
  .found__name { display: flex; justify-content: space-between; gap: var(--space-100); padding-bottom: var(--space-050); border-bottom: var(--border); font-size: var(--fs-200); color: var(--color-text-700); }
  .found__name b { color: var(--color-text-900); }
  .found__hues { display: grid; gap: var(--space-025); }
  .found__hue { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); height: var(--space-150); border-radius: var(--border-radius-400); overflow: hidden; }
  .found__type { display: grid; gap: var(--space-050); }
  .found__type > * { margin: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; line-height: 1.15; color: var(--color-text-900); }
  .found__bars { display: grid; gap: var(--space-050); }
  .found__bar { height: var(--space-050); max-width: 100%; background-color: var(--color-primary-400); border-radius: var(--border-radius-100); }
  .found__shadows { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-150); padding: var(--space-050) var(--space-050) var(--space-100); }
  .found__shadow { display: grid; place-items: center; height: var(--space-400); background-color: #fff; border-radius: var(--border-radius-400); font-size: var(--fs-100); color: var(--color-text-700); }
  @media (max-width: 40rem) {
    .found { grid-template-columns: minmax(0, 1fr); }
    .found__hue { height: var(--space-100); }
    .found__type > * { white-space: normal; }
  }
`;

export async function foundationsPanel() {
  const tokens = await readFile(join(ROOT, "dist/configure-tokens.css"), "utf8");
  const names = (re) => [...tokens.matchAll(re)].map((m) => m[1]);
  const hues = HUES.map((hue) => names(new RegExp(`^\\s*(--color-${hue}-\\d+):`, "gm")));
  const spaces = names(/^\s*(--space-\d+):/gm).filter((t) => t !== "--space-0");
  const shadows = names(/^\s*(--elevation-\d+):/gm);
  // The samples of the six headings are the ones of the Typography page.
  const type = await readFile(join(ROOT, "examples/foundations/typography.html"), "utf8");
  const headings = [...type.matchAll(/<span class="(u-text-h[1-6])">([^<]+)<\/span>/g)].map((m) => [m[1], m[2]]);
  if (!hues.every((h) => h.length) || !spaces.length || !shadows.length || headings.length !== 6) throw new Error("The foundations panel has a part with no tokens.");

  const count = (n, word) => `${n} ${word}`;
  const part = (name, note, body, wide) => `<div class="found__part${wide ? " found__part--wide" : ""}"><div class="found__name"><b>${name}</b><span>${note}</span></div>${body}</div>`;
  const html = `<style>${STYLE}</style>
<div class="found">
${part("Color", `${count(hues.length, "hues")}, ${count(hues.flat().length, "steps")}`, `<div class="found__hues">${hues.map((steps) => `<div class="found__hue">${steps.map((t) => `<span style="background-color: var(${t})"></span>`).join("")}</div>`).join("")}</div>`, true)}
${part("Type", count(headings.length, "heading styles"), `<div class="found__type">${headings.map(([cls, text]) => `<span class="${cls}">${text}</span>`).join("")}</div>`)}
${part("Space", count(spaces.length + 1, "steps"), `<div class="found__bars">${spaces.map((t) => `<span class="found__bar" style="width: var(${t})"></span>`).join("")}</div>`)}
${part("Elevation", count(shadows.length, "shadows"), `<div class="found__shadows">${shadows.map((t) => `<span class="found__shadow" style="box-shadow: var(${t})">${t.replace("--elevation-", "")}</span>`).join("")}</div>`)}
</div>`;
  return { html, styles: [], stage: "", name: "Foundations" };
}
