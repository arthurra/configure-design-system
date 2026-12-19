// The home page. The copy is in the first person and is Ryan's to approve.
import { loadSite, titleOf } from "./_lib/source.js";
import { layout, frame, href, ARROW, FIRST_PAGE } from "./_lib/render.js";
import { foundationsPanel } from "./_lib/foundations.js";

// The live example of the home page: a list with no open record, so the example's
// aria-current is removed.

// The screens of an app, in a strip that the reader can scroll. site.js adds the two buttons
// and the position. With no script, the strip scrolls with the pointer and the keyboard.
const PREV = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5"/></svg>`;
function shots(app, list) {
  const slides = list.map(([file, name, alt], i) => `
            <li class="shots__slide" data-name="${name}">
              <img class="screen screen--shot" src="assets/images/home/${file}.png" width="1600" height="1000"${i ? ` loading="lazy"` : ""} alt="${alt}">
            </li>`).join("");
  return `<div class="shots" role="group" aria-roledescription="carousel" aria-label="Screens of ${app}">
          <ul class="shots__track" tabindex="0" aria-label="Screens of ${app}: ${list.length} images">${slides}
          </ul>
          <div class="shots__bar">
            <p class="shots__status" aria-live="polite">${list[0][1]}</p>
            <div class="shots__buttons" hidden>
              <button class="action action--quiet action--sm" type="button" data-shots="-1" aria-label="Previous screen">${PREV}</button>
              <button class="action action--quiet action--sm" type="button" data-shots="1" aria-label="Next screen">${ARROW}</button>
            </div>
          </div>
        </div>`;
}

const MARKETPLACE = [
  ["marketplace-promotion", "Promotion", "A promotion page in the marketplace: the navbar, a card for the promoter with a video, the product with its photo and description, and a list of three suppliers with prices and a Checkout button."],
  ["marketplace-assistant", "Product assistant", "The product assistant in the marketplace: a conversation about a condenser with tiles that narrow the results, the active filters above the prompt field, and a list of products with their promotions."],
  ["marketplace-cart", "Cart", "The cart in the marketplace: the cart total, and one table for each of three suppliers with lead times, unit prices, quantity fields and a Checkout button."],
];
const SELLER = [
  ["seller-quote", "Quote", "A quote in the seller tools: the title and description with tabs for products, attachments and discussion, a table of products with tags, lead times and line totals, and a card with the customers, the total and the Publish button."],
  ["seller-orders", "Orders", "The Orders page of the seller tools: tabs for three periods, totals for purchases, customers and revenue, and a table of orders with a status tag and actions in each row."],
  ["seller-order-details", "Order", "An order in the seller tools: the status, date and customer, a table of the products in the request, and a quote table with a checkbox, a lead time field and a price field in each row."],
];

export default class {
  data() {
    return { permalink: "index.html" };
  }

  async render() {
    const { pages, counts } = await loadSite();
    const root = "";
    const first = href(root, FIRST_PAGE);
    const n = (x) => x.toLocaleString("en-US");
    const specimen = frame(await foundationsPanel(), root, "Live example: the color, type, space and motion tokens of the system");
    const main = `  <main class="home" id="main">
    <section class="lead">
      <h1>The Configure design system</h1>
      <p>Configure is a construction procurement marketplace: a buyer platform, supplier storefronts and seller tools. This is the design system that all of it was built on. It is written in Sass and ships as one stylesheet.</p>
      <p class="lead__credit">Designed and built by Ryan Arthur, 2020 to 2025.</p>
      <div class="lead__actions">
        <a class="action" href="${first}">Browse the components</a>
      </div>
    </section>

    <figure class="specimen" id="specimen">
      ${specimen}
      <figcaption>The foundations, drawn live from the tokens: color, type, space and motion. Every component is built from these.</figcaption>
    </figure>

    <section class="qualities" aria-label="What the system is good at">
      <div class="quality">
        <h2>Flexible</h2>
        <p>No framework is required. A component is semantic HTML with BEM class names, so it works wherever the stylesheet loads. The same compiled CSS ran a Blazor app and a Flask app.</p>
        <dl class="facts facts--stack">
          <div><dt>stacks, Blazor and Flask, on one stylesheet</dt><dd>2</dd></div>
          <div><dt>the whole system, compressed</dt><dd>${n(counts.cssKb)} KB</dd></div>
        </dl>
      </div>
      <div class="quality">
        <h2>Scalable</h2>
        <p>A small set of parts covers a large product. These components and form elements were enough to build about 450 views across the suite, with one designer and three engineers.</p>
        <dl class="facts facts--stack">
          <div><dt>components and form elements</dt><dd>${n(counts.parts)}</dd></div>
          <div><dt>views and components built from them in the apps</dt><dd>About 450</dd></div>
        </dl>
      </div>
      <div class="quality">
        <h2>Maintainable</h2>
        <p>Design tokens hold the colors, type, spacing, elevation and motion. The styles take their values from the tokens, so a change to one token reaches every part that uses it. The source is ${n(counts.sassFiles)} small Sass files.</p>
        <dl class="facts facts--stack">
          <div><dt>design tokens</dt><dd>${n(counts.tokens)}</dd></div>
          <div><dt>references to a token in the styles</dt><dd>${n(counts.tokenRefs)}</dd></div>
        </dl>
      </div>
    </section>

    <section class="apps" aria-labelledby="apps-title">
      <h2 id="apps-title">The apps it supported</h2>
      <p class="apps__intro">The apps were built at different times, on two stacks. One shared stylesheet kept them looking like one product.</p>
      <div class="apps__list">
        <article class="app">
          ${shots("the Configure marketplace", MARKETPLACE)}
          <h3>Configure marketplace</h3>
          <p class="app__stack">Blazor</p>
          <p>A buyer finds a product, compares suppliers and checks out, on pages built from the same components. It started as a proof of concept and launched as Configure in 2023.</p>
        </article>
        <article class="app">
          ${shots("the seller tools", SELLER)}
          <h3>Seller tools</h3>
          <p class="app__stack">Blazor, then Flask</p>
          <p>A seller receives a request, prices it and sends a quote. The seller portal began in Blazor and moved to Flask in 2024. The Flask app loaded the same compiled stylesheet, so it kept the same look.</p>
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
          <a href="${href(root, "foundations/color")}">The foundations ${ARROW}</a>
          <p>Color, type, spacing, elevation and motion, and the ${n(counts.tokens)} design tokens behind them.</p>
        </li>
        <li>
          <a href="${first}">The components ${ARROW}</a>
          <p>Every component rendered live, with the markup to copy and the tokens it uses.</p>
        </li>
      </ul>
    </section>
  </main>`;
    return layout({ root, title: "Configure Design System", description: `The Configure design system: ${counts.tokens} design tokens, ${counts.parts} components and form elements and ${counts.layouts} page layouts, written in Sass and shipped as one stylesheet.`, home: true, main });
  }
}
