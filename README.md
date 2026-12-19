# Configure Design System

Tokens, base styles, components and layouts for the Configure apps: the Configure marketplace (first as Atlas, the original app's codename, then as the relaunched Configure app in Configure/Web and Configure.Client), the seller portal in Blazor and Flask, and the Approvals prototype. DemandPortal (Bid Day) isn't a consumer: it runs on Blazorise and Bootstrap 5. Until now the system lived as hand-copied folders inside each app. This project merges every copy into one source of truth, and it'll become the basis of a documentation site.

- **Baseline:** Configure.Client `Client/Client/Styles` (working tree, Sep 2025), the most mature copy.
- **Folded in:** later extensions from SellerPortal.Python, patterns that only existed in Atlas (generation 1), restored bits from Configure/Web, and unmerged branch work.
- **Full history and every decision:** [`docs/provenance.md`](docs/provenance.md). **The original audit:** [`docs/merge-analysis.md`](docs/merge-analysis.md).

## Structure

```
src/
  index.scss          → dist/configure.css          (core)
  print.scss          → dist/configure-print.css    (opt-in, media="print")
  integrations/       → dist/integrations/*.css      (opt-in third-party skins, e.g. DataTables)
  tokens/             color, type, spacing, radius, elevation, motion, z-index, breakpoints, mixins
  base/               reset, root custom properties, typography, tables, buttons/, form-elements/
  components/         one partial per component
  layouts/            navbar, static, golden, filters
  utilities/          u-* helpers (spacing, color, flex, grid, text, position, animation…)
assets/images/        background tile
examples/<group>/     documentation examples (components, forms, layouts, utilities): 30 pages, 104 examples
playground/           zero-dependency viewer for the examples
playground/site/      prototype of the docs site: home page and component page
site/                 the docs site (Eleventy): templates, stylesheet and browser scripts
scripts/              serve.mjs (playground server), check-tokens.mjs (token lint), build-tokens.mjs (tokens-only CSS), usage-audit.py (how the apps used a component)
docs/                 plan, conventions, writing rules, site design rules, merge analysis, provenance, legacy artifacts
```

## Use

```html
<link rel="stylesheet" href="dist/configure.css">
<!-- optional -->
<link rel="stylesheet" href="dist/configure-print.css" media="print">
<link rel="stylesheet" href="dist/integrations/datatables.css">
```

**Icons.** Components reference Font Awesome 6 glyphs through `var(--ff-icon)` ("Font Awesome 6 Pro", falling back to "Font Awesome 6 Free"). No icon font is bundled: load FA 6 Free, or a Pro kit you're licensed for, in the app. Every glyph the styles draw exists in Free. The examples use Pro, mostly the regular style, as the Configure apps did; with Free, an example icon that Free does not have shows as blank.

**Fonts.** DM Sans, Barlow and DM Mono load from Google Fonts in `base/_font.scss`.

## Develop

```bash
npm install          # installs Dart Sass and Eleventy
npm run build        # core + print + integrations into dist/
npm run check        # build, then fail on any undefined custom property
npm run playground   # http://localhost:4310/playground/
npm run site         # build, then write the docs site to _site/
npm run site:serve   # the docs site at http://localhost:4320/
```

Without npm, any Dart Sass ≥ 1.80 works: `sass --no-source-map src/index.scss dist/configure.css`. The playground server only needs Node.

Before adding or porting anything, read [`docs/conventions.md`](docs/conventions.md). It covers naming, tokens, accessibility, the partial template and the examples format. [`docs/writing.md`](docs/writing.md) controls the text of the docs site, and [`docs/site-design.md`](docs/site-design.md) controls its look and its pages.

## Roadmap

The full plan, the decisions behind it and the progress checklist live in [`docs/plan.md`](docs/plan.md). In short:

0. ~~Foundation: merge every copy, resolve the design decisions~~ (v0.1)
1. Prototype the docs site's home page and a component page
2. Complete the source: the 18 missing example pages, token pages, usage guidance
3. Build the docs app
4. Story and home content
5. Launch publicly
6. Portfolio case study
