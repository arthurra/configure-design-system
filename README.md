# Configure Design System

The design system behind Configure, a construction procurement marketplace. It has the design tokens, base styles, components and layouts that the Configure marketplace and its seller tools were built on. It is written in Sass and ships as one stylesheet.

Designed and built by Ryan Arthur, 2020 to 2025.

Documentation: https://arthurra.github.io/configure-design-system/

## What is in it

- **Tokens** for color, type, spacing, radius, elevation, motion and layers, as CSS custom properties.
- **Base styles** for text, tables, buttons and form elements.
- **Components**, one Sass partial for each.
- **Layouts** for the navbar and the page.
- **Utilities** with the `u-` prefix.
- **Examples** for each part, as plain HTML. The documentation site is generated from them.

A component is semantic HTML with BEM class names. No framework is necessary.

## Structure

```
src/
  index.scss          → dist/configure.css          the system
  print.scss          → dist/configure-print.css    optional, for media="print"
  integrations/       → dist/integrations/*.css      optional styles for third-party tools (DataTables)
  tokens/             color, type, spacing, radius, elevation, motion, layers, breakpoints, mixins
  base/               reset, root custom properties, typography, tables, buttons, form elements
  components/         one partial for each component
  layouts/            navbar, static, golden, filters
  utilities/          the u-* classes
examples/<group>/     the examples of each part, with their notes
site/                 the documentation site (Eleventy): templates, stylesheet and scripts
scripts/              build-tokens.mjs, check-tokens.mjs, check-prose.mjs
assets/images/        the images of the system and of the site
```

## Use

```html
<link rel="stylesheet" href="dist/configure.css">
<!-- optional -->
<link rel="stylesheet" href="dist/configure-print.css" media="print">
<link rel="stylesheet" href="dist/integrations/datatables.css">
```

**Icons.** The styles draw Font Awesome 6 icons through `var(--ff-icon)`: "Font Awesome 6 Pro" first, then "Font Awesome 6 Free". No icon font is in this repository. Load Font Awesome 6 Free, or a Pro kit that you have a license for. Each icon that the styles draw is in Free. The examples use Pro, as the Configure apps did. With Free, an example icon that Free does not have is blank.

**Fonts.** DM Sans, Barlow and DM Mono load from Google Fonts in `src/base/_font.scss`.

## Develop

```bash
npm install          # Dart Sass, Eleventy, Pagefind and Shiki
npm run build        # the stylesheets, into dist/
npm run check        # build, then fail if a custom property is not defined
npm run check:prose  # check the text of the examples against the writing rules
npm run site         # build, then write the documentation site to _site/
npm run site:serve   # the documentation site at http://localhost:4320/
```

Without npm, Dart Sass 1.80 or later builds the system: `sass --no-source-map src/index.scss dist/configure.css`.

## License

The code is available under the [MIT License](LICENSE).

The license does not apply to the screen captures in `assets/images/home/`. They show the Configure apps, with names, logos and photos that are the property of other companies. Font Awesome and the fonts from Google Fonts have their own licenses.
