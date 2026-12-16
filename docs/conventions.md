# Conventions

How the Configure Design System is written. Every new or ported partial follows these rules. This file will become the "Contributing" page of the documentation app.

## Layout

```
src/
  index.scss            entry point → dist/configure.css
  tokens/               Sass maps + mixins. No CSS output on their own.
  base/                 element defaults, typography, buttons/, form-elements/
  components/           one partial per component block
  layouts/              page-level shells (navbar, static, golden, filters…)
  utilities/            single-purpose u-* helpers
examples/<group>/<name>.html   documentation examples (see below)
docs/                   analysis, provenance, conventions
```

Each folder has an `_index.scss` that `@forward`s its partials. When you add a partial, you add it to that index; the order follows the cascade.

## Naming

- **BEM blocks:** `.block`, `.block__element`, `.block--modifier`, `.block__element--modifier`.
- **Utilities** start with `u-`: `u-text-truncate`, `u-mb-100`.
- **States:** prefer native attributes and pseudo-classes (`[disabled]`, `[aria-selected="true"]`, `[open]`, `:checked`). Use `is-*` classes only when no attribute fits.
- **Scale steps** are numeric and match the tokens (`025, 050, 100 … 900`). Never use t-shirt sizes (`sm/md/lg`) for spacing. Component *size* modifiers (`--sm`, `--lg`) are fine.

## Tokens: always use custom properties

| Need | Use | Don't use |
|---|---|---|
| Color | `var(--color-{role}-{step})`, where role is `primary, secondary, success, warning, danger, info, text, link`. Fall back to `var(--color-{hue}-{step})` for hue-specific UI. | Hex values, raw `hsl()`. Exception: `#fff` and translucent black overlays. |
| Spacing | `var(--space-{step})` | Literal `rem` or `px` |
| Type | `var(--fs-{step})`, `var(--ff-{role})`, and the mixins `h1…h6`, `body-text`, `small-text`, `title-base`, `title-alt` from `base/_typography` | Literal font sizes |
| Border | `var(--border)`, `var(--border-width)`, `var(--border-color)` | `2px solid …` |
| Radius | `var(--border-radius-100 / 400 / 700)` | Literal radii. Use `999px` only for pills. |
| Shadow | `var(--elevation-100 / 400 / 500 / 700)`, `var(--inset-shadow-*)` | Literal `box-shadow` |
| Motion | `var(--transition-duration)`, `var(--ease-*)`, `var(--transition-timing-function)` | Literal `ms`/`cubic-bezier`, except as multiples: `calc(var(--transition-duration) * 2)` |
| Stacking | `var(--z-*)` (see `tokens/_z-index.scss`) | Literal z-index |
| Breakpoints | `@include mq(medium)` (≤65em) or `@include mq(small)` (≤40em). Desktop-first. | Raw `@media` |

### Mapping from Atlas (generation 1) tokens

| Atlas | Configure |
|---|---|
| `--spacing-xs / sm / md / lg / xl / xxl` | `--space-025 / 050 / 100 / 150 / 200 / 250` |
| `--spacing-xxxl` (5.5rem) | `--space-500` or `--space-600` |
| `--color-primary`, `--orange-400` | `--color-primary-400` |
| `--color-primary-light`, `--orange-100` | `--color-primary-025` or `-050` |
| `--color-secondary`, `--navy-400` | `--color-secondary-500` |
| `--color-secondary-light`, `--navy-100` | `--color-secondary-025` |
| `--color-{danger,success,info,warning}` | `--color-{role}-400` (warning text → `-500`) |
| `--color-{role}-light` | `--color-{role}-025` or `-050` |
| `--text-color` / `-light` / `-dark`, `--title-color` | `--color-text-100` / `-025` / `-400`, `--color-text-700` |
| `--link-color` | `--color-link-400` |
| `--gray-100 … 600` | `--color-gray-025 / 075 / 200 / 400 / 500 / 700` (nearest by lightness: 96 / 78 / 63 / 47 / 34 / 22%) |
| `--border-radius` (0.5rem) | `--border-radius-700` |
| `--border-curved-radius` (1.5rem) | `var(--space-150)` |
| `--border-width` (2px) | `--border-width` (1px). Accept the thinner line. |
| `--box-shadow` / `--box-shadow-dark` | `--elevation-400` / `--elevation-500` |
| `--mobile-breakpoint` (950px) | `@include mq(medium)` |
| `--h1 … --h6`, `--p`, `--label` | mixins `h1 … h6`, `body-text`, `h5` (Atlas defines `--label: var(--h5)`) |

## Accessibility

- Visible focus uses `:focus-visible`, normally via `@include focus;`. Never remove an outline without replacing it.
- Motion: `base/_reset` already shortens all animations under `prefers-reduced-motion`. Don't make meaning depend on animation.
- Text color must reach 4.5:1 against its background (3:1 for ≥18.66px bold or ≥24px text and for UI shapes).
- Hide content visually with `@include sr-only`, never `display: none`, when screen readers need it.

## Partial template

```scss
// <Component name>
// Source: <where it came from>, ported to Configure tokens (<yyyy-mm>).
@use "../tokens/mixins" as *;
@use "../base/typography" as *; // only if needed

/* ---------------------------------------- */
/*                 EXAMPLE                  */
/* ---------------------------------------- */

/*
<div class="block">…minimal markup…</div>
*/

/* ---------------------------------------- */
/*                  STYLES                  */
/* ---------------------------------------- */

.block { … }
```

Use Sass nesting with `&__element` and `&--modifier`. Keep selectors shallow (≤ 3 levels).

## Documentation examples

Every component gets `examples/<group>/<name>.html`, where group is `components`, `forms`, `layouts` or `utilities`. The file holds HTML fragments only (no `<html>` or `<body>`), so the docs app and playground can inject them:

```html
<!--
  @component Popover
  @group components
  @source Atlas · components/_popover.css
  @summary Rich, click-triggered panel anchored to a control. Use a tooltip for one-line hints.
-->
<section data-example="Default" data-description="Optional one-sentence note.">
  …markup…
</section>
<section data-example="Right aligned">
  …
</section>
```

Show realistic content: product, quote and order language from the Configure apps, no lorem ipsum. Show every modifier at least once.

Show components on the surface they're used on. Cards are layout containers that sit on the app's dark textured background, so an example built from cards gets `data-stage="app"` on its `<section>`. On a white surface, inside a card, group content with a tile (`.tile`, `.tile--light`), never a card.

## Building

```bash
npm run build
```

`npm run build` uses the `sass` npm package. Without npm, any Dart Sass ≥1.80 works:

```bash
sass --no-source-map src/index.scss dist/configure.css
```

To check a single partial, compile it alone:

```bash
sass --no-source-map --load-path=src src/components/_popover.scss > /dev/null
```
