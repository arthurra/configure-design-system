// Code highlighting at build time, with Shiki. The theme has no colors of its own: each kind
// of token gets a custom property, and site.css gives the properties their values from the
// tokens of the system.
import { createHighlighter, createCssVariablesTheme } from "shiki";

const theme = createCssVariablesTheme({ name: "site", variablePrefix: "--code-", fontStyle: true });
let highlighter;

// Returns the HTML to put in <pre><code>. The text of the result is the code, so the Copy
// button copies it as it is written.
export async function highlight(code) {
  highlighter ??= createHighlighter({ themes: [theme], langs: ["html"] });
  const html = (await highlighter).codeToHtml(code, { lang: "html", theme: "site" });
  return html.match(/<code>([\s\S]*)<\/code>/)[1];
}
