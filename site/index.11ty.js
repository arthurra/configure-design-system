// The home page. The copy is in the first person and is Ryan's to approve.
import { loadSite, titleOf } from "./_lib/source.js";
import { layout, frame, href, ARROW, FIRST_PAGE } from "./_lib/render.js";

// The live example of the home page: a list with no open record, so the example's
// aria-current is removed.
const SPECIMEN = ["components/master-list", "List/detail screen"];

export default class {
  data() {
    return { permalink: "index.html" };
  }

  async render() {
    const { pages, counts } = await loadSite();
    const root = "";
    const first = href(root, FIRST_PAGE);
    const n = (x) => x.toLocaleString("en-US");
    const found = pages.find((p) => p.id === SPECIMEN[0])?.sections.find((s) => s.name === SPECIMEN[1]);
    if (!found) throw new Error(`The home page has no example: ${SPECIMEN.join(" # ")}`);
    const specimen = frame({ ...found, html: found.html.replace(/\s+aria-current="[^"]*"/g, "") }, root, `Live example: ${titleOf(SPECIMEN[0])}, ${SPECIMEN[1]}`);
    const main = `  <main class="home" id="main">
    <section class="lead">
      <h1>The design system behind the Configure suite.</h1>
      <p>I built this system in code across five years of work on Configure, starting the week I replaced Bootstrap in the first prototype. It grew into the tokens and components behind the Configure marketplace and its seller tools, and it let me design in the browser alongside three engineers and ship without a handoff from Figma.</p>
      <div class="lead__actions">
        <a class="action" href="${first}">Browse the components</a>
      </div>
    </section>

    <figure class="specimen" id="specimen">
      ${specimen}
      <figcaption>This is a list and detail screen, running live from the same source files as the rest of the site.</figcaption>
    </figure>

    <section class="scale" aria-labelledby="scale-title">
      <div>
        <h2 id="scale-title">The size of the work</h2>
        <p>The first two numbers come from the git history of the Configure apps between 2020 and 2025. The other two are counted from this repository each time the site is built.</p>
      </div>
      <dl class="facts">
        <div><dt>lines of hand-authored CSS and SCSS</dt><dd>About 25,000</dd></div>
        <div><dt>Blazor views and components built on it</dt><dd>About 450</dd></div>
        <div><dt>components and form elements documented here, with ${n(counts.examples)} live examples</dt><dd>${n(counts.pages)}</dd></div>
        <div><dt>design tokens, from color to motion</dt><dd>${n(counts.tokens)}</dd></div>
      </dl>
    </section>

    <section class="apps" aria-labelledby="apps-title">
      <h2 id="apps-title">The apps it supported</h2>
      <p class="apps__intro">I was the only designer, working with three engineers, and the apps were built at different times on two different stacks. Sharing one set of styles kept them looking like one product.</p>
      <div class="apps__list">
        <article class="app">
          <div class="screen">Screen to come: the Configure marketplace</div>
          <h3>Configure marketplace</h3>
          <p class="app__stack">Blazor</p>
          <p>The marketplace started as Atlas, the proof of concept we built with KLH Engineers' development team, and relaunched as Configure in 2023. Storefronts, search and the activity feed were all built from the same components.</p>
        </article>
        <article class="app">
          <div class="screen">Screen to come: the seller portal</div>
          <h3>Seller tools</h3>
          <p class="app__stack">Blazor, then Flask</p>
          <p>The seller portal began in Blazor and moved to Flask in 2024. The Flask app loaded the stylesheet compiled for the marketplace, so both apps kept the same look.</p>
        </article>
        <p class="apps__also">It also ran the Clipboards approvals concept, a 2022 browser prototype built for a founder pitch that never shipped.</p>
      </div>
    </section>

    <section class="next" aria-labelledby="next-title">
      <h2 id="next-title">Where to go next</h2>
      <ul class="next__list">
        <li>
          <b>The story <small class="planned">· not written yet</small></b>
          <p>How the copies of the system living in each app were audited and merged into one source.</p>
        </li>
        <li>
          <a href="${first}">The components ${ARROW}</a>
          <p>Every component rendered live, with the markup to copy and the tokens it uses.</p>
        </li>
      </ul>
    </section>
  </main>`;
    return layout({ root, title: "Configure Design System", description: "The design system behind the Configure suite: one token foundation in code, shared by Configure's Blazor and Flask apps.", home: true, main });
  }
}
