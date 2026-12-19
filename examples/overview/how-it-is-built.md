---
title: How it is built
summary: One Sass source, in five layers, compiles to one stylesheet. A small set of rules for names and tokens keeps each new part consistent with the parts that exist.
---

## Structure

The source has five folders. Each folder is one layer of the system.

| Folder | Content |
|---|---|
| `src/tokens/` | The Sass maps for color, type, space, radius, elevation, motion and layers, and the mixins. This folder makes no CSS by itself. |
| `src/base/` | The custom properties, the reset, the type styles, and the defaults for each element. Buttons and form elements are here. |
| `src/components/` | One partial for each component. |
| `src/utilities/` | Classes that do one thing. |
| `src/layouts/` | The page shells: navbar, static, golden and filters. |

Each folder has an index file that lists its partials in the order of the cascade. To add a partial, add one line to that index.

The entry point is `src/index.scss`. It loads the layers in this order: base, components, utilities, layouts. The result is one file, `dist/configure.css`. Two parts are optional and compile to their own files: the print stylesheet and the DataTables integration.

## Names

- A component is a BEM block: `.block`, `.block__element`, `.block--modifier`.
- A utility class starts with `u-`: `u-text-truncate`, `u-mb-100`.
- A state uses a native attribute or a pseudo-class where one exists: `[disabled]`, `[aria-selected="true"]`, `[open]`, `:checked`. Use an `is-` class only where no attribute exists for the state.
- A step of a scale is a number that matches its token: `025`, `050`, `100` to `900`. Spacing has no names such as small, medium and large.
- A size modifier of a component can have a short name: `--sm`, `--lg`.

## Tokens

A partial does not contain a literal value where a token exists. Each value comes from a custom property, so one change to a token changes each component that uses it.

| Need | Use |
|---|---|
| Color | `var(--color-{role}-{step})`. The roles are primary, secondary, success, warning, danger, info, text and link. Use `var(--color-{hue}-{step})` only where no role fits. |
| Space | `var(--space-{step})` |
| Type | `var(--fs-{step})`, `var(--ff-{role})`, and the mixins `h1` to `h6`, `body-text` and `small-text` |
| Border | `var(--border)`, `var(--border-width)`, `var(--border-color)` |
| Radius | `var(--border-radius-100)`, `-400` or `-700` |
| Shadow | `var(--elevation-{step})`, `var(--inset-shadow-{step})` |
| Motion | `var(--transition-duration)`, `var(--transition-timing-function)`, `var(--ease-{curve})`. A longer time is a multiple: `calc(var(--transition-duration) * 2)` |
| Layer | `var(--z-{layer})` |
| Breakpoint | `@include mq(medium)` for 65em or less, `@include mq(small)` for 40em or less |

The Foundations pages show each token.

## Accessibility

These rules apply to each component.

- An element that can have focus shows a visible focus ring. The `focus` mixin supplies it with `:focus-visible`.
- The reset makes each animation and each transition instant when the user sets reduced motion. No meaning depends on an animation.
- Text has a contrast of 4.5:1 or more with its background. Large text, icons and the shapes of controls have 3:1 or more.
- Content that only a screen reader needs uses the `sr-only` mixin. It does not use `display: none`.

## Build and checks

| Command | Result |
|---|---|
| `npm run build` | Compiles the stylesheet, the print stylesheet, the integrations and the token file. |
| `npm run check` | Builds, then fails if the CSS refers to a custom property that no rule defines. |
| `npm run watch` | Compiles the stylesheet again after each change. |

The build needs only Dart Sass. The system is built and checked with Dart Sass 1.80, and the Sass has the syntax of that version.
