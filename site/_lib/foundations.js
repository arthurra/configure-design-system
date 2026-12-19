// The panel of foundations on the home page: color, type, space and motion in one frame.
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
  .found__type > * { margin: 0; line-height: 1.15; color: var(--color-text-900); }
  .found__type > p { max-width: 24rem; margin-top: var(--space-050); line-height: 1.5; color: var(--color-text-100); }
  .found__bars { display: grid; gap: var(--space-050); }
  .found__bar { height: var(--space-050); max-width: 100%; background-color: var(--color-primary-400); border-radius: var(--border-radius-100); }
  .found__curves { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--space-100) var(--space-050); }
  .found__curve { display: grid; gap: var(--space-025); font-size: var(--fs-100); color: var(--color-text-700); text-align: center; }
  .found__curve svg { display: block; width: 100%; height: auto; background-color: var(--color-gray-025); border-radius: var(--border-radius-400); }
  .found__curve path { fill: none; stroke: var(--color-primary-400); stroke-width: 3; stroke-linecap: round; }
  @media (max-width: 40rem) {
    .found { grid-template-columns: minmax(0, 1fr); }
    .found__hue { height: var(--space-100); }
  }
`;

export async function foundationsPanel() {
  const tokens = await readFile(join(ROOT, "dist/configure-tokens.css"), "utf8");
  const names = (re) => [...tokens.matchAll(re)].map((m) => m[1]);
  // Gray has one more step than the other hues (010). The panel leaves it out, so that each row has the same steps.
  const hues = HUES.map((hue) => names(new RegExp(`^\\s*(--color-${hue}-\\d+):`, "gm")).filter((t) => t !== "--color-gray-010"));
  const steps = hues[0].length;
  const spaces = names(/^\s*(--space-\d+):/gm).filter((t) => t !== "--space-0");
  // Each easing curve is drawn from the four numbers of its cubic-bezier value. It does not move.
  const curves = [...tokens.matchAll(/^\s*--ease-([a-z]+):\s*cubic-bezier\(([^)]+)\)/gm)].map((m) => {
    const [x1, y1, x2, y2] = m[2].split(",").map(Number);
    const x = (v) => 10 + 80 * v, y = (v) => 70 - 40 * v;
    return `<div class="found__curve"><svg viewBox="0 0 100 100" role="img" aria-label="The curve ${m[1]}"><path d="M${x(0)},${y(0)} C${x(x1)},${y(y1)} ${x(x2)},${y(y2)} ${x(1)},${y(1)}"/></svg><span>${m[1]}</span></div>`;
  });
  // The samples of the six headings are the ones of the Typography page.
  const type = await readFile(join(ROOT, "examples/foundations/typography.html"), "utf8");
  const sample = (cls) => type.match(new RegExp(`<span class="${cls}">([^<]+)</span>`))?.[1];
  const text = type.match(/<p>([^<.]+\.)/)?.[1];
  const lockup = [["u-text-h1", sample("u-text-h1")], ["u-text-h4", sample("u-text-h4")]];
  if (!hues.every((h) => h.length === steps) || !spaces.length || !curves.length || !text || lockup.some(([, t]) => !t)) throw new Error("The foundations panel has a part with no tokens.");

  const count = (n, word) => `${n} ${word}`;
  const part = (name, note, body, wide) => `<div class="found__part${wide ? " found__part--wide" : ""}"><div class="found__name"><b>${name}</b><span>${note}</span></div>${body}</div>`;
  const html = `<style>${STYLE}</style>
<div class="found">
${part("Color", `${count(hues.length, "hues")}, ${count(steps, "steps")} each`, `<div class="found__hues">${hues.map((steps) => `<div class="found__hue">${steps.map((t) => `<span style="background-color: var(${t})"></span>`).join("")}</div>`).join("")}</div>`, true)}
${part("Type", "DM Sans and Barlow", `<div class="found__type">${lockup.map(([cls, t]) => `<span class="${cls}">${t}</span>`).join("")}<p>${text}</p></div>`)}
${part("Space", count(spaces.length + 1, "steps"), `<div class="found__bars">${spaces.map((t) => `<span class="found__bar" style="width: var(${t})"></span>`).join("")}</div>`)}
${part("Motion", count(curves.length, "easing curves"), `<div class="found__curves">${curves.join("")}</div>`)}
</div>`;
  return { html, styles: [], stage: "", name: "Foundations" };
}
