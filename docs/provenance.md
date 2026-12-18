# Provenance

Where every part of the merged system came from, what was renamed or fixed on the way in, and what's still undecided. Read alongside [`merge-analysis.md`](merge-analysis.md), the audit that drove the merge.

## 1. Baseline

`src/` started as an exact copy of **Configure.Client `Client/Client/Styles`** as it stood in the working tree on 2026-12-15 (branch `developer`). That includes uncommitted Sep 2025 edits:
- the title/text font switch from Outfit to DM Sans
- `text-wrap: balance` and letter-spacing in `base/_typography`
- a modal footer stretch rule

After the copy, the compiled CSS was diffed rule by rule against a fresh compile of the original. Only the intended differences below remained.

| Change | Why |
|---|---|
| `site.scss` → `index.scss`; MudBlazor snackbar override removed | Vendor glue for one app, not part of the system |
| Font Awesome 6 **Pro** CSS and webfonts removed from `base/_font.scss` / `vendor/` | Pro assets can't be redistributed. `--ff-icon` now falls back to "Font Awesome 6 Free"; the consuming app loads the icon font |
| Outfit removed from the Google Fonts import | Unused after the DM Sans switch |
| `url("../images/bg-tile.png")` → `../assets/images/bg-tile.png` | New project layout |
| `Styles/Colors.cs` moved to `docs/legacy/Colors.cs` | Unused C# constants from the Configure/Web era. Kept as a record of the earlier hex palette |

## 2. Token fixes

| Fix | Detail |
|---|---|
| **Z-index scale** (`tokens/_z-index.scss`, `--z-*`) | 20 literal z-index values replaced by named layers (below −1, base 1, raised 2, control 10, dropdown 15, sticky 100, overlay 1000). Values are unchanged except **tooltip: 1000 → 1100**, so tooltips sit above modals |
| `warning-050` → `yellow-050` | Was mapped to `yellow-025`, identical to `warning-025` (copy-paste error) |
| **Broken text tokens restored** | On 2023-09-27 ("Update color palette") the semantic text scale went from 12 steps (`text-N` = `gray-N`) to 6 steps (`text-025` = gray-300 … `text-900` = gray-800). References to removed steps silently resolved to `unset` for two years. Restored to the original intent: `text-300` → `text-025` (disabled buttons, button counter, modal, form-group), `text-600` → `text-400` (media carousel, pagination), Atlas-era `--text-color-500` → `text-100` (menu-button). |
| `alert__text` | Referenced the non-existent `text-600`, so it always inherited the alert color. Now explicitly `inherit`, so the look is unchanged |
| `tag--button` hover | Referenced the non-existent `text-500`. Now `text-700` |
| `scripts/check-tokens.mjs` | New lint that fails the build on any undefined custom property, so this class of bug can't recur |

## 3. Folded in from SellerPortal.Python (Oct–Nov 2024)

SellerPortal.Python's `static/css/overrides.css` was a staging area: rules tagged `/* migrated */` (50) were already in Configure.Client. The 77 untagged rules were reviewed one by one:

| Rule(s) | Outcome | Where |
|---|---|---|
| `modal-container--fixed-right` + `fixedModalIn/Out`, `overlayOut`, `modalOut` | **Added** (side panel + closing animation) | `components/_modal.scss` |
| `.modal-container.close` | **Renamed** to `.modal-container--closing` (`.close` collides with Bootstrap) | same |
| `.modal-container--fixed-right .modal__body { flex-direction: column-reverse }` | Skipped: chat-panel specific | — |
| `.modal-close-overlay--transparent`, `.fixed-panel__header` | Skipped: no visible effect / unused in templates | — |
| `.button-group` (joined) | **Added**; outer corners follow the pill button radius | `base/buttons/_group.scss` |
| `table--highlight-info`, `tfoot` spacing, `tr:focus-visible` | **Added** | `base/_table.scss` |
| `.table--data-table` (DataTables skin) | **Added as opt-in integration**; `text-600` → `text-700` | `integrations/datatables.scss` |
| `print.css` | **Added as opt-in** print stylesheet | `print.scss` |
| `.tag` color `text-025` → `text-050` | **Added**: fixes AA contrast (4.0 → 5.2:1) | `components/_tag.scss` |
| `tag--light`, `tag[data-status="Draft"]`, Archived → neutral gray | **Added** (Archived was red in Configure.Client) | same |
| `chat__message-media` column hook (`--col`), list spacing | **Added** | `components/_chat.scss` |
| `*:focus-visible { z-index }` | **Added** as `var(--z-raised)` | `base/_reset.scss` |
| `u-flex-inline` | **Added** | `utilities/_display.scss` |
| `form-group--toggle`, toggle tweaks, big-money input | Handed to the forms port (see §5) | `base/form-elements/` |
| `h4 { font-style: italic }`, `.tile { font-family: text }` | **Not applied: decision needed** (§7) | — |
| `#loadingSpinner`, Google Maps controls, `.static-layout .card`, `!important` repeats of existing utilities, empty rules, menu-button avatar tweaks | Skipped: app-specific or no-ops | — |

## 4. Folded in from Atlas (generation 1) and other sources

### Into existing components (done by hand)

| Atlas / source | Merged as | Notes |
|---|---|---|
| `button--outline`, `button--white` | `button--outline` | White fill, intent border, dark text |
| `button--active`, `button--pressed` | `[aria-pressed="true"]` / `button--active` | |
| `button--block` | `button--block` | |
| `button--rounded` | — | Canonical buttons are already pills |
| `button-group` (spaced row) | `.flex` | `.button-group` now means joined (§3) |
| `button--confirm`, `button--hover` | — | Niche / state-as-class |
| `tag--white` | `tag--light` | |
| `tag--purple` | `tag--purple` | |
| `tag--segmented`, `tag__segment--*` | same, plus primary/warning/info segments | |
| `card--ghost` | `card--plain` | "Ghost" now means skeleton loaders |
| `card--hover` | `card--interactive` | Adds focus ring and glow |
| `card--placeholder`, `card--inactive`, `card--selected` | same (+ `[aria-selected="true"]`) | `card--placeholder` was already used in app markup but undefined |
| `alert--primary`, `alert--warning` | same, plus `alert--success` | Warning text uses `warning-700` for contrast |
| `alert--centered` | — | Canonical alerts are already centered |
| `accordion--card` | — | Canonical accordion is already card-styled |
| `tree-view`, `accordion__summary-actions` | same | Atlas accordions had no tile (the boxed look was the opt-in `accordion--card`), so a nested tree drew no boxes. The canonical accordion is a tile, so `.tree-view` turns it off at every level and keeps Atlas's tree summary values: body text, 20px × 8px padding, 28px line height. Differences from Atlas, left for the owner: Atlas rows were always tall (about 58px in the first version, 2021-10-12, and about 68px from the next day's "Mobile layout" commit). Atlas hover turned the text orange on the pale tint; here the text stays dark, since orange on the tint fails contrast. Atlas showed the browser's triangle on the left; the canonical accordion draws +/− on the right, so rows with no children show a + that opens nothing. Atlas row buttons were 48px (its 3rem input height); canonical buttons are 40px. The first port missed the tile reset, so every level drew a full tile; fixed 2026-12-15 |
| `table__actions`, `table__indicator` | same | |
| `tab-link__submenu` | — | Clashes with the scrolling tab strip; use a `menu-button` inside a tab |
| `.u-sticky` (Configure/Web, dropped later) | restored | Unlike `u-sticky-t`, stays sticky on small screens |
| Avatar "Edit" overlay (branch `mockup/user-profile-form`, never merged) | `avatar--editable` | Opt-in modifier instead of changing `avatar--button`; label via `--avatar-edit-label` |

### New partials (ported in parallel)

_To be completed: see §5._

## 5. Ported components and forms

### Overlays, navigation and loading (from Atlas, Approvals)

| Atlas | Configure | Notes |
|---|---|---|
| `.has-popover` / `.popover` / `.has-popover--right` | `.popover` / `.popover__panel` / `.popover--right` | Panel is now a sibling of the trigger (it was nested inside a `<button>`, which put its text into the button's name). Opens on hover/focus, or on click when built on `<details>`. Closed panels use `visibility: hidden`, so they can't be tabbed into. White panel, `--elevation-700`, `--z-dropdown` to match `menu-button`. Title is `h5` and no longer orange (orange fails AA at small sizes) |
| `.breadcrumb` (div) / `.breadcrumb__link.active` | `nav.breadcrumb` > `ol.breadcrumb__list` / `[aria-current="page"]` | Separator moved to `li + li::before` and hidden from screen readers. Current page is `text-700` bold, not orange. **New:** `breadcrumb--inverse` for the navy page background |
| `ghost-*` + `moving-gradient` | `.skeleton` + `--text / --inline / --image / --fill / --avatar` + avatar size scale | Renamed: "ghost" read as a button style. Shimmer is built in (`skeleton-shimmer`) and respects reduced motion |
| `.fade-in-slide-up`, `.fade-in-scale-up` | `.u-fade-in-slide-up`, `.u-fade-in-scale-up` | Animate `translate`/`scale`, not `transform`, so they don't fight hover lifts; fill-mode `backwards` for staggered delays |

**Follow-ups:**
- **Popovers.** Hover popovers can't be dismissed with Escape without JS (WCAG 1.4.13), and nothing flips them at the viewport edge. CSS anchor positioning and the `popover` attribute are the long-term fix.
- **Avatar sizes.** They're hard-coded rem values, and `.skeleton` copies them. Make them tokens so the two can't drift apart.

### Data display and layout (from Atlas)

| Atlas | Configure | Notes |
|---|---|---|
| `activity-feed__list-item…` | `.activity-feed` > `__list` > `__item` (`__intro`, `<time class="__time">`, `__content`, `__title`, `__subtitle`, `__actions`), `__item--celebration` | Flattened names (`__body` wrapper dropped). Celebration shimmer is `yellow-050` → `gray-025`, staggered with `--activity-feed-offset`. Sticky header uses `--z-sticky` |
| `master-list__list-item(-button)`, `.active` | `.master-list` > `__item` > `__button`, `__meta` | Selection is `aria-current` / `aria-selected`, not a class that was applied inconsistently. Meta text lightens on the selected (navy) row for contrast. Height via `--master-list-max-height` |
| `image-gallery__options-list / __option-button / __viewer…` (and the `image-galley` typo) | `.image-gallery` = `media-carousel` viewer + `__thumbnails` strip of `__radio` + `__thumbnail` | Reuses the carousel's frame, buttons and image fallback. Adds letterboxing (`object-fit: contain`) so tall product shots don't stretch the frame. Thumbnails move below the viewer at `mq(medium)` |
| `table.comparison-table`, `.flag`, `u-bg-danger-light` + tooltip | `div.table.comparison-table > table`, `__flag` (a `.tag`), `__requirement`, `__cell--mismatch` | Built on `.table`. Scrolls horizontally with a sticky first column, and keeps columns side by side on small screens instead of `.table`'s stacked cards. Mismatches get an icon plus screen-reader text, not just a red fill |
| `layout-container__filters-container-*`, `filter-group__*` | `.filter-layout` (`__sidebar`, `__content`, `__header`, `__breadcrumb`, `__title`, `__body`) + `.filter-group` | Standalone layout, no longer tied to Atlas's app shell. Facets use real checkbox/radio inputs, with focus shown via `:has(> input:focus-visible)`. On small screens the sidebar stacks above results (Atlas hid it entirely) |

**Follow-ups:**
- **List/detail layout.** The master-list example pairs the list with a detail pane using grid utilities. A tiny `layouts/_list-detail.scss` would make that pattern official.
- **Reuse.** `filter-group` draws its own checkbox glyphs and `filter-layout__breadcrumb` is minimal. Switch them to the ported `.checkbox` and `.breadcrumb` once forms land.
- **Media carousel.** A standalone `media-carousel` still stretches on tall images. Consider moving the gallery's letterbox fix into the carousel itself.
- **Keyframes.** `skeleton-shimmer` and `activity-feed-shimmer` are identical keyframes with different timing. Merge them into one shared `shimmer` when Sass is modernized.

### Forms (from Atlas, SellerPortal.Python)

| Source | Configure | Notes |
|---|---|---|
| Atlas `form-group--checkbox` (input inside label), `--icon-radio` / `--icon-checkbox`, `.checkbox > input + label` | `base/form-elements/_checkbox.scss`: checkbox cards (`form-group--checkbox`, same structure as radio), `form-group--tiles` + `__tile-icon` for radio or checkbox, standalone `label.checkbox` (`__input`, `__box`, `__label`) | Card styles now come from one shared `choice-card()` mixin used by radio and checkbox. Unchecked checkbox cards show an empty box, so many-of reads differently from one-of. Standalone box supports indeterminate |
| Atlas `.fieldset` | `_fieldset.scss` (same names) | Joined groups sharing one border; the hovered or focused group lifts as a whole |
| Atlas input-group grid areas | `_input-group.scss`: `.input-group` > `__label` + `__inputs` | One legend over a row of fields (dimensions, city/state/ZIP) |
| Atlas `form-group--keyvalue-grid`, `__input-keyvalue-key/-value` | `form-group--keyvalue`, `__input--key/--value`, `__pair` | |
| Atlas `--sm/--md/--xl`, `--inline`, `__help-text--*`, `__input--nobox` | `form-group--sm/--lg` (`--input-length`), `--inline` (label beside field, `--label-length`), `--success/--warning/--info/--danger` (+ `--error` alias), `__description--*`, `__input--plain` | States color the border and add an icon, so color isn't the only signal |
| Configure.Client `form-group--readonly` (used in markup, never styled) | styled: full-contrast text, dashed underline, lock icon, visible focus | |
| Atlas `.form-footer` | merged into `.form__footer` | |
| SellerPortal.Python `form-group--toggle`, toggle label, thumb check icon, big-money `place-items` | folded into `_toggle.scss` / `_big-money.scss` | Toggle row text raised to body size (SellerPortal left it at 12px). The check icon no longer hides the visibility toggle's eye-slash |

**Fixes to canonical forms, now visible in the output:**
- **Radio check badge.** The selector was missing `&`, so the green corner check on selected radio cards never rendered. It does now, and was kept (decision 9A) Checkbox cards share it, with no empty box before checking (the port had added one; Atlas never had it). The badge uses a plain check instead of a circle-check, which shrank to a thin ring inside the round badge (2026-12-15).
- **Readonly focus.** Inputs with `readonly` had no visible focus. They now get the standard focus ring.
- **Toggle focus.** `:focus-within` became `:has(.toggle__input:focus-visible)`, so the ring no longer shows on mouse clicks.
- **Broken tokens.** `--color-text-300` (form button) → `text-100`, and `--space--100` (radio footer) → `0`, matching what had actually been rendering.
- **Card width.** Radio, checkbox, toggle and key/value groups got `place-items: normal`. The base `place-items: start` shrank cards to their text width in current Chrome.
- **Selects.** Size modifiers now apply to selects, and `[multiple]` drops the arrow.
- **Select height.** Selects were 42px beside 40px inputs. Their line height subtracted the 1px `--border-width`, but fields have drawn a 2px `--input-border-width` since Configure.Client's "Button style updates" (2023-09-29), three days after the select rule. It now subtracts the field border, so every select is 40px. Fixed 2026-12-15.
- **File remove button tooltip.** The bubble was centered on a button at the row's end and pushed the page into horizontal scroll. A new `tooltip-end` mixin and `.tooltip--end` class align it to the trigger's end edge.

**Follow-ups:**
- **Help text position.** Atlas showed help text below the field; canonical `__description` sits in the label above it. Decide whether a below-field slot is needed.
- **Long readonly values** are cut off at the field's width. Pair `--readonly` with `--lg`, or adopt `field-sizing: content`.
- **Disabled selects.** `form-group--is-disabled` and the select's arrow both use the group's `::before` / `::after`, so they clash. This is a pre-existing canonical bug.
- **Tooltips in general** center on their trigger with no edge detection. `tooltip--end` covers the known case; anchor positioning is the general fix, as for popovers.

## 6. Deliberately left out

- **Product-specific (Atlas):** `product-card`, `old-product-card`, `product-code-constructor`, `configurator`, `layout/_amp`, `layout/_campaign`.
- **Not part of the system:** `_subscriptions.css`, a pasted third-party pricing table with non-BEM class names.
- **Vendor glue:** Comet Chat, MatBlazor and MudBlazor overrides, Google Maps controls.
- **DemandPortal:** its `Styles/` folder is an unused copy of Configure.Client; the app runs on Blazorise + Bootstrap 5.
- **Blazor SellerPortal and Configure/Web:** older snapshots. Their few unique rules are covered above.

## 7. Design decisions

Calls that change how the apps look or behave, made by the owner on 2026-12-15. `playground/decisions.html` is the rendered log.

### Decided and applied (nine on 2026-12-15, decisions 10 and 11 on 2026-12-17)

| # | Decision | Chosen | What changed |
|---|---|---|---|
| 1 | CTA contrast (white on `primary-400` was 3.09:1). Four rounds; passed on: darker orange, dark text (1), a large label, since a size change belongs in a size modifier (2), arrow cut out in the fill color (3), arrow changing color on hover (4) | K | Both CTAs: dark fill matched in darkness (new `primary-900` → `orange-900`; `secondary-700`), edge matching the fill, white label (14.60 / 13.48:1), and an arrow chip from the `button-cta-arrow` mixin: white arrow on `primary-400` / new `secondary-300` = hsl(206, 80%, 48%) (3.09 / 3.79:1). Hover unchanged, arrow stays white. Disabled and icon-only CTAs have no arrow |
| 2 | Secondary button contrast (white on `secondary-050` was 1.66:1, 1.13:1 on hover) | B | `.button--secondary` uses `text-700`, no text shadow: 6.64:1, 9.78:1 on hover |
| 3 | Muted text `text-025` (small text failed: placeholders 3.84:1, button counter 3.96:1) | B | Placeholders use `text-050`. The default `.button__counter` used it also, until that class became placement only (2026-12-18) and took the look of `.counter`. `u-color-text-025` is documented as icons and large text only; small muted text uses `u-color-text-050`. Radio cards apply their focus color to either |
| 4 | Italic `h4` | A | No change: upright. No app rule depends on the italic. Configure.Client commented it out in June 2024. SellerPortal.Python still has it live, because the November 2024 change that turned it off (`rich-docs` branch) was reverted |
| 5 | Tile font | C | No system change. The "Pricing & availability upon request" tile drops `u-text-h6` in the apps, so it reads as a sentence; emphasis shouldn't come from a heading utility |
| 6 | Breakpoints | B | Tabs use `mq(medium)` instead of a raw 950px query. No magic numbers: every layout switches at `small` or `medium` |
| 7 | Original-spec badge (Pro-only `rectangle-pro` glyph) | C | `select-tile--original` shows a "Spec" text badge inside the tile; `--recommended` stays as an alias. The text comes from `--select-tile-original-label`. Example: `examples/components/select-tile-list.html` |
| 8 | Filter sidebar on small screens | B | `filter-layout--drawer`: below `medium` the sidebar becomes a slide-in panel opened by `.filter-layout__toggle`, with an overlay, a sticky header and footer, and one copy of the filter markup. The app toggles `filter-layout--open` and handles focus. Example: `examples/layouts/filters.html` |
| 9 | Radio card check badge | A | Kept the fixed green corner check |
| 10 | CTA fills (2026-12-17). Revises decision 1: the dark fills were cohesive but had little effect. Seven sets compared in `playground/options-success-cta.html`; passed on: all dark (2), `orange-600` for the primary fill, which looked brown (3), all four fills at step 400, where the orange and the red were too much alike (4), no danger CTA (6) | Set 7 | Each intent has a CTA: mid-tone fill, edge matching the fill, white label, dark arrow chip. Primary `primary-500` / `primary-800` (label 4.68:1), secondary `secondary-400` / `secondary-700` (7.24:1), success `success-400` / `success-700` (5.08:1), danger `danger-500` / new `danger-800` → `red-800` (6.32:1). All arrows 10.73:1 or more. `orange-500` changed from hsl(17, 76%, 46%) to hsl(17, 90%, 43%): it was the only 500 step that did not carry a white label (4.41:1). The danger fill is one step darker than `danger-400` (4.82:1) to keep it apart from the orange. Hover is the light fill of each intent, as before. Each chip is three steps darker than its fill, so `primary-800` (→ `orange-800`) replaced `primary-900`. `secondary-300`, which decision 1 added for the chip, had no use left and was removed. On 2026-12-18 `danger-700` was tried for the danger chip, to remove `danger-800` (the chip is its one use). The chip had 1.70:1 against the fill, not 2.17:1, and looked weaker on the button, so `danger-800` stays. A change of `danger-700` to `red-800` was passed on: seven other rules use `danger-700` for text. A `danger-400` fill with a `danger-700` chip (2.23:1, label 4.82:1) was compared next to the primary CTA and passed on again: the red is too near the orange |
| 11 | Tag text and border (2026-12-17). The text ranged from 4.09:1 to 9.49:1 on the tints, and the primary tag failed 4.5:1. Compared in `playground/options-tag-chip.html`; passed on: `primary-700` for the primary tag alone (T3), levelled color tags with the gray tags unchanged (L2) | L3 | Each tag sets its text in the step of its hue nearest 6:1 on its own tint (now 5.38 to 6.43:1): primary new `primary-600` → `orange-600`, secondary `secondary-400`, `tag--purple` and the Purchase Order status `purple-500`, default `text-100`. Success, warning, danger and info did not change. The default tag's border is `gray-100` (2.30:1 on white, was 1.41:1), the step that the color tags use. The `warning-100` moved from `yellow-200` to `yellow-400`, so that the border of the warning tag (its one use) is as dark as the other borders (1.71:1 to 2.13:1 on white). The Archived status had its own lighter gray (`text-050`, `gray-050` border) from SellerPortal.Python. No other tag used that style, so its rule was removed and it takes the default tag (A2; passed on the on-white style, A3, which is the brightest tag on a gray surface). `toggle-tag__label` includes the tag mixin and follows |

## 8. Icons used in CSS

Components insert Font Awesome glyphs with `content:` through `var(--ff-icon)` ("Font Awesome 6 Pro", then "Font Awesome 6 Free"). All 22 codepoints used in `dist/configure.css` were checked against the FA 6.5 Free stylesheet:

- **19 exist in Free**: check, xmark, lock, image, circle-check, circle-info, ban, minus, circle-exclamation, eye, eye-slash, triangle-exclamation, cart-shopping, square, caret-down, angle-right, square-check, trash-can, user-large.
- **Accordion `plus-large` / `minus-large` (Pro-only)**: swapped to `plus` / `minus`, which exist in both. Under Pro the icons look slightly heavier than before.
- **`select-tile--recommended` used `rectangle-pro` (Pro-only)**: replaced by a text badge (decision 7C). As of 2026-12-15 all 22 codepoints in `dist/configure.css` exist in Free.

Re-run this check whenever a component adds a `content: "\…"` glyph.