# Conventions

How the Configure Design System is written. Every new or ported partial follows these rules. This file is our working reference and is not on the site. The parts that describe the system itself (structure, names, tokens, accessibility, build) are on the site as the page "How it is built" (`examples/overview/how-it-is-built.md`). When a rule in one of those parts changes, change that page also.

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

If an example uses a file of this repository, write its path from the root of the repository: `assets/images/configure-icon.png`. The site and the playground find the file from that path.

Give an icon the Font Awesome style that the apps used for it. Most icons are `fa-regular`. If the apps did not use the icon, use `fa-regular`. The preview pages load Font Awesome 6 Pro from a kit.

Show components on the surface they're used on. Cards are layout containers that sit on the app's dark textured background, so an example built from cards gets `data-stage="app"` on its `<section>`. On a white surface, inside a card, group content with a tile (`.tile`, `.tile--light`), never a card.

### Attributes of an example

| Attribute | Necessary | Function |
|---|---|---|
| `data-example` | Yes | The name of the example. It is the heading of the example on the page. |
| `data-description` | No | One or two sentences below the heading. |
| `data-stage` | No | The surface of the example. `app`: the background of the apps, with padding. `page`: the background of the apps with no padding, for a navbar or a container. `tall`: a white frame of a fixed height. `tall-page`: a frame of a fixed height on the background of the apps. |
| `data-width` | No | The width of the screen in px. A frame that is not tall is made smaller to fit the page. A tall frame is centered at that width, for a small screen. |
| `data-height` | No | The height of a tall frame, for example `36rem`. The default is 26rem. |
| `data-body-class` | No | A class for the body of the frame, for example `static-layout`. |
| `data-styles` | No | Stylesheets that the example needs in addition to `configure.css`, with commas between them. A path is from the root of the project. An `https:` address loads before `configure.css`. |

The header tag `@partials` names the partials of the page, with commas between them. It is necessary where the name of the example file is not the name of the partial, or where two partials have that name.

## Component pages

The docs site makes each component page from the files of the component. Do not write the same text in two files.

| File | Written by | Content |
|---|---|---|
| `examples/<group>/<name>.html` | A person | The examples and the header tags |
| `examples/<group>/<name>.md` | A person | The guidance |
| `src/**/_<name>.scss` | A person | The styles. The site reads the tokens from them. |

Each part of the page has one source.

| Part of the page | Source |
|---|---|
| Title | `@component` |
| Summary | `@summary` |
| Source chip | The paths of the partials |
| Examples | The `<section data-example>` elements |
| Modifiers | `## Modifiers` in the guidance file |
| Accessibility | `## Accessibility` in the guidance file |
| Tokens | Each `var(--token)` in the partials |

### Records that the site does not show

The `@source` tag of an example file records where the component came from. `examples/used-in.json` records which apps used each component; `scripts/usage-audit.py` writes it, with no arguments. The site shows neither. They are our own records (`plan.md` section 1).

### Guidance file

```markdown
## Modifiers

| Class | Effect |
|---|---|
| `button--sm` | Makes the button small. |

## Accessibility

- If a button has only an icon, add an `aria-label` that names the action.
```

| Section | Rule |
|---|---|
| `## Modifiers` | A table with one row for each modifier in the Sass. Write what the modifier does. |
| `## Accessibility` | What the markup must have. |

Two rules apply to all the sections:

1. Write what the Sass and the markup do. Do not tell the reader when to use the component. A rule must have evidence in the apps, but the page does not show the evidence.
2. Write the text to the rules in `writing.md`.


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

## Card titles

The title of a card is an `h3` with the class `card__title`. The title of a page, in the first card of the page, is an `h1` with the same class. The class sets the box of the title and not its type, so the heading element sets the size. Configure.Client and SellerPortal.Python use these two levels (51 `h1`, 64 `h3`).
