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
      <p>One set of design tokens, components and layouts ran the Configure marketplace and its seller tools. I designed the system and built it in code over five years, working in the browser alongside three engineers.</p>
      <div class="lead__actions">
        <a class="action" href="${first}">Browse the components</a>
      </div>
    </section>

    <figure class="specimen" id="specimen">
      ${specimen}
      <figcaption>A list and detail screen, running live from the system's stylesheet.</figcaption>
    </figure>

    <section class="scale" aria-labelledby="scale-title">
      <div>
        <h2 id="scale-title">The size of the system</h2>
        <p>The first two numbers come from the Configure apps, 2020 to 2025. The other two are counted from the source each time the site is built, along with the ${n(counts.examples)} live examples on these pages.</p>
      </div>
      <dl class="facts">
        <div><dt>lines of hand-authored CSS and SCSS</dt><dd>About 25,000</dd></div>
        <div><dt>Blazor views and components built on it</dt><dd>About 450</dd></div>
        <div><dt>components and form elements</dt><dd>${n(counts.parts)}</dd></div>
        <div><dt>design tokens, from color to motion</dt><dd>${n(counts.tokens)}</dd></div>
      </dl>
    </section>

    <section class="apps" aria-labelledby="apps-title">
      <h2 id="apps-title">The apps it supported</h2>
      <p class="apps__intro">The apps were built at different times, on two stacks. One shared stylesheet kept them looking like one product.</p>
      <div class="apps__list">
        <article class="app">
          <div class="screen">Screen to come: the Configure marketplace</div>
          <h3>Configure marketplace</h3>
          <p class="app__stack">Blazor</p>
          <p>Storefronts, search and the activity feed, all built from the same components. It started as Atlas, a proof of concept, and relaunched as Configure in 2023.</p>
        </article>
        <article class="app">
          <div class="screen">Screen to come: the seller portal</div>
          <h3>Seller tools</h3>
          <p class="app__stack">Blazor, then Flask</p>
          <p>The seller portal began in Blazor and moved to Flask in 2024. The Flask app loaded the same compiled stylesheet, so it kept the same look.</p>
        </article>
        <p class="apps__also">It also ran the Clipboards approvals concept, a browser prototype from 2022.</p>
      </div>
    </section>

    <section class="next" aria-labelledby="next-title">
      <h2 id="next-title">Where to go next</h2>
      <ul class="next__list">
        <li>
          <a href="${href(root, "overview/overview")}">Overview ${ARROW}</a>
          <p>What the system is, what's in it and how it works.</p>
        </li>
        <li>
          <a href="${first}">The components ${ARROW}</a>
          <p>Every component rendered live, with the markup to copy and the tokens it uses.</p>
        </li>
      </ul>
    </section>
  </main>`;
    return layout({ root, title: "Configure Design System", description: "The Configure design system: design tokens, components and layouts, written in Sass, behind the Configure marketplace and its seller tools.", home: true, main });
  }
}
