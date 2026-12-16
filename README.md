# Configure Design System

Tokens, base styles, components and layouts for the Configure apps: the buyer portal, seller portal, demand portal, approvals and Atlas. Until now the system lived as hand-copied folders inside each app. This project merges every copy into one source of truth, and it'll become the basis of a documentation site.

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
playground/           zero-dependency viewer for the examples (prototype of the docs app)
scripts/              serve.mjs (playground server), check-tokens.mjs (token lint)
docs/                 merge analysis, provenance, conventions, legacy artifacts
```

## Use

```html
<link rel="stylesheet" href="dist/configure.css">
<!-- optional -->
<link rel="stylesheet" href="dist/configure-print.css" media="print">
<link rel="stylesheet" href="dist/integrations/datatables.css">
```

**Icons.** Components reference Font Awesome 6 glyphs through `var(--ff-icon)` ("Font Awesome 6 Pro", falling back to "Font Awesome 6 Free"). No icon font is bundled: load FA 6 Free, or a Pro kit you're licensed for, in the app.

**Fonts.** DM Sans, Barlow and DM Mono load from Google Fonts in `base/_font.scss`.

## Develop

```bash
npm install          # installs Dart Sass
npm run build        # core + print + integrations into dist/
npm run check        # build, then fail on any undefined custom property
npm run playground   # http://localhost:4310/playground/
```

Without npm, any Dart Sass ≥ 1.80 works: `sass --no-source-map src/index.scss dist/configure.css`. The playground server only needs Node.

Before adding or porting anything, read [`docs/conventions.md`](docs/conventions.md). It covers naming, tokens, accessibility, the partial template and the examples format.

## Roadmap

1. ~~Merge every copy into one source~~ (v0.1, this)
2. ~~Resolve the open design decisions~~ Done 2026-12-15: all nine applied (`docs/provenance.md` §7, `playground/decisions.html`)
3. Example pages for the 18 components that don't have one yet: back-link, chat, config-list, counter, dashboard, kvp, loading-spinner, media-carousel, media-player, menu, menu-button, pagination, product-tile, social-link, tabs, tile, toggle-tag, tooltip. Their markup is already in each partial's `EXAMPLE` comment; tokens and typography need pages too
4. Modernize Sass: `sass:map` instead of global `map-get`, and fix the mixed-declaration warnings ahead of Dart Sass 3
5. Documentation app: token pages generated from `tokens/`, component pages from `examples/`, plus usage guidance, rationale and the evolution story
