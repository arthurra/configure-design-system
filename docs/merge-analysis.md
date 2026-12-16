# Configure design system — merge analysis

_Analysis date: 2026-12-15. Baseline: `Configure.Client/Client/Client/Styles` on branch `developer`, working tree._

**Method.** Each Sass copy was compiled on its own with Dart Sass 1.80.6, the binary bundled with the projects' `AspNetCore.SassCompiler` package. The plain-CSS copies were read directly. Every rule was parsed into a selector and its declarations, then checked against *everything* the canonical system defines, so moved or renamed rules don't show up as false gaps. Usage was measured by parsing `class="…"` attributes and class-like strings in Configure.Client's 94 `.razor` files. Font Awesome and other vendor files were excluded throughout.

---

## 1. Key findings

1. **Configure.Client is the right baseline, but its newest edits aren't committed.** The working tree has uncommitted changes from Sep 2025 in `tokens/_typography.scss` (Outfit → DM Sans), `base/_typography.scss` (`text-wrap: balance`, letter-spacing) and `components/_modal.scss`. Those edits are the *only* difference between Configure.Client and DemandPortal. Commit or copy them before extracting.
2. **DemandPortal contributes nothing.** Its `Styles/` folder is a byte-for-byte copy of Configure.Client's committed version, added in one commit on 2024-12-05, and **the app doesn't load it**. DemandPortal runs on Blazorise + Bootstrap 5 + Inter; its `wwwroot/css/site.css` is hand-written Bootstrap overrides. Only 1 of its 52 Razor files uses a design-system class. Its `Pages/Mocks` are Bootstrap screens, not examples of this system.
   - Latent conflict (not verified by building): `AspNetCore.SassCompiler` is still referenced, and its default output is the same `wwwroot/css/site.css` as the hand-written overrides.
3. **The Blazor SellerPortal and Configure/Web are just older snapshots.** Almost every rule they have that Configure.Client lacks is an earlier version of a rule that was later rewritten: `:focus` → `:focus-visible`, the old `menu-button` structure, `a` rules duplicated by `@use`. What's genuinely unique is small:
   - Configure/Web: `.u-sticky`, extra color-utility steps (`u-color-{primary,secondary,text}-{075,200,300,600,800,900}`) dropped when the semantic scales were cut to 6 steps, and `.media-carousel__paginator .dot`.
   - SellerPortal: `.page-header`.
4. **The SellerPortal overlap is really in SellerPortal.Python, a Flask app.** It's a fifth consumer:
   - `static/css/site.css` is a compiled copy of Configure.Client (1,222 selectors, only 14 missing from canonical).
   - `static/css/overrides.css` (898 lines, Oct–Nov 2024) was a **staging area**: 50 rules are tagged `/* migrated */`, meaning they had already been moved into the canonical Sass. The other 77 never were, and they include real new patterns (§4.1).
   - `static/css/print.css` is the only print stylesheet anywhere.
   - About 70 Jinja templates provide **framework-free HTML implementations**, the closest thing to docs-ready examples.
5. **Atlas holds the largest set of patterns Configure.Client lacks, plus the only living style guide.** But it's the previous generation: t-shirt-size tokens, no `:focus-visible`, older BEM layout classes. Port its patterns into the new token system rather than copying them.
6. **Some style work never got merged.**
   - Configure.Client `origin/mockup/user-profile-form` (2023-12-12): edit-avatar hover overlay, ~8 lines not in HEAD.
   - Configure.Client `origin/design-enhancements` (2024-05-29): already merged apart from one line.
   - Atlas `design/mobile-sticky-navbar` (2 commits, 2022-11). The Atlas `purchase/*` branches (2021) predate the token structure; ignore them.
7. **Markup uses 14 classes the system doesn't define.** Most are leftovers from earlier generations, which means silent styling bugs today (§6.1).
8. **Token discipline is strong.** Spacing, type, radius, easing and breakpoints are at 93–95% token adoption. The weak spots are shadows (60%) and colors (81%), with no z-index scale (§6.2).
9. **There's a clear accessibility progression worth telling in the case study.**
   - Atlas: 0 `:focus-visible` rules and 80 bare `:focus` rules.
   - Configure.Client: 27 `:focus-visible` rules, a `focus` mixin and a `prefers-reduced-motion` reset.
   - Two contrast problems remain (§6.3).
10. **Some files can't be published as-is.** Font Awesome **6 Pro** webfonts and CSS are committed in Configure.Client (`Styles/vendor/fontawesome`) and Atlas, and Pro files can't be redistributed. Two `nuget.config` files contain plaintext Azure DevOps tokens. Some templates are named after specific customers. All of this must be removed or anonymized before anything goes public.

---

## 2. Lineage

| When | Copy | Format | Size | Status |
|---|---|---|---|---|
| Jun 2022 | Auto Submittals Sketch `css/` | CSS | 1,637 lines | Origin sketch (no git) |
| Jun–Jul 2022 | Configure Approvals `wwwroot/css` | CSS | 2,992 | Blazor prototype |
| 2020 → Apr 2023 | Atlas `wwwroot/css` | CSS | 8,279 | `tokens/` added Oct 2022; style guide at `/styleguide` |
| Jun–Sep 2023 | Configure `Web/Styles` | **Sass** | 2,782 | First Sass port ("Add style folder structure") |
| Sep 2023 → Sep 2025 | **Configure.Client `Client/Client/Styles`** | Sass | 5,926 | **Canonical** |
| Nov 2023 | SellerPortal `Client/Styles` | Sass | 3,920 | Snapshot taken between Configure/Web and Configure.Client |
| 2024 | SellerPortal.Python `static/css` | compiled CSS + overrides | 7,856 + 898 + 108 | Live extensions (§4.1) |
| Dec 2024 | DemandPortal `Styles` | Sass | 5,919 | Dead copy; not loaded |

**Authorship of style commits:**
- Configure.Client: Ryan Arthur 256 of 259.
- SellerPortal.Python: 141 of 144.
- Configure/Web: 99 of 102.
- Atlas: 567 of 654.

---

## 3. Canonical inventory (Configure.Client)

### Tokens (`tokens/` → emitted as custom properties by `base/_root.scss`)

| Token group | Scale | Custom property |
|---|---|---|
| Color, base palette | gray, red, orange, yellow, green, blue, purple; steps 025/050/075/100–900 (gray adds 010) | `--color-{hue}-{step}` |
| Color, semantic layer | primary (orange), secondary (custom blue), success (green), warning (yellow), danger (red), info (blue), text (gray), link (info); steps 025/050/100/400/500/700 (text: …/900) | `--color-{role}-{step}` |
| Type scale | 100–900: 0.75 → 8rem ("mostly augmented fourth") | `--fs-{step}` |
| Font families | title & text: DM Sans · title-alt: Barlow · mono: DM Mono · icon: Font Awesome 6 Pro | `--ff-{role}` |
| Spacing | 0, 025, 050, 100–300 in 0.5rem steps, then 400–900 in 1rem steps (0 → 9rem) | `--space-{step}` |
| Radius | 100 (2px), 400 (4px), 700 (8px), all derived from spacing | `--border-radius-{step}` |
| Border | width `max(0.0625rem, 1px)`, style, color (gray-050), shorthand | `--border*` |
| Elevation | 100, 400, 500, 700 (layered) + insets 100/400/700 | `--elevation-*`, `--inset-shadow-*`, plus `--box-shadow-*` and `--text-shadow-*` aliases |
| Motion | 8 easings (sine → expo, circ, bounce); duration 150ms | `--ease-*`, `--transition-*` |
| Breakpoints | small 40em, medium 65em (desktop-first `max-width`) | `mq()` mixin |

**Mixins:** `mq`, `container`, `anti-container`, `flex`, `grid`, `sr-only`, `img-fallback($icon)` (broken-image placeholder), `glow-shadow($color)`, `focus`.

### Modules

- **base:** reset, root, font, typography, table, hr, lists, form.
- **buttons:** button plus primary, secondary, success, danger, info, link, text, icon (with an icon-over-label variant), size, CTA, and a counter badge.
- **form elements:** form-group (label, description, icons at start/end, start/end buttons, input footer, error message, disabled), select, textarea, radio/radio-group, toggle, number stepper, file (drop zone and file list), big-money, validation errors.
- **components (25):** accordion, alert, avatar (+ group), back-link, card, chat, config-list, counter, dashboard, kvp, loading-spinner (9 variants + fullscreen grid), media-carousel, media-player, menu, menu-button (positions, submenu), modal, pagination, product-tile, select-tile-list, social-link, tabs, tag, tile, toggle-tag, tooltip.
- **layouts:** navbar (with nav drawer), static, golden.
- **utilities:** color, container, display, flex (`flex--*` modifiers and gaps on the spacing scale), grid, margin/padding on the spacing scale, position (sticky top/bottom), size, text (headings as utilities, truncate, multiline truncate).

### Built-in documentation
25 partials already contain HTML usage examples in comments: most of `buttons/`, form-group, select, textarea, file, table, avatar, media-carousel, toggle-tag, tag, accordion, product-tile, pagination, card, modal, counter, tabs and menu-button.

**Partials with no example:** alert, tooltip, loading-spinner, select-tile-list, tile, config-list, dashboard, chat, menu, kvp, social-link, media-player, back-link, radio, toggle, number, big-money, validation-errors, typography, every layout, and every utility.

### What gets used (Configure.Client markup)
- **Most-used blocks** (occurrences): `flex` 817, `form-group` 390, `card` 389, `button` 380, `menu-button` 199, `u-text` 179, `modal` 141, `avatar` 122, `dashboard` 108, `tile` 87, `grid` 60, `tag` 45, `alert` 40.
- **MudBlazor:** used only twice (the snackbar), so this app is essentially pure design system.
- **Defined but never used in markup:** `social-link`, `static-layout`, `unstyled-list`, `validation-errors`, `error-summary`, and many generated utilities. Unused modifiers include:
  - `card--{border,danger,info,success,stretch,no-shadow}`
  - `tag--{button,danger,dark,error,secondary,sm,warning}`
  - `select-tile--{add,disabled,selected}`
  - `product-tile--{horizontal,small}`
  - `table--condensed`, `alert--dashed`, `button--warning`

---

## 4. What to fold in

### 4.1 Tier 1: same generation, low effort

| Pattern | Source | Notes |
|---|---|---|
| **Side panel / slide-over** (`modal-container--fixed-right`, `fixed-panel__header`, `modal-close-overlay--transparent`, `@keyframes fixedModalIn/Out`, `overlayOut`, `modalOut`) | SellerPortal.Python `overrides.css` | A new pattern: a right-docked modal variant with enter/exit animation |
| **Button group** (`.button-group`) | SellerPortal.Python `overrides.css` | Joined buttons with first/last-child radius handling. Atlas also has one; reconcile the two |
| **Data table skin** (`.table--data-table`) | SellerPortal.Python `overrides.css` | Styles the DataTables plugin with system tokens. Document it as an integration, not core |
| `table--highlight-info`, `tfoot` styles, `tr:focus-visible` | SellerPortal.Python | Small table additions |
| `tag--light`, `tag[data-status=…]` mapping, revised `.tag` | SellerPortal.Python | Status→tag mapping is a reusable convention worth documenting |
| `form-group--toggle`, `form-group__toggle-label` | SellerPortal.Python | Toggle inside a form-group layout |
| `u-flex-inline`, revised `u-text-truncate`, `u-text-link` | SellerPortal.Python | Utilities |
| Global `*:focus-visible`, `chat:empty::before`, chat list spacing | SellerPortal.Python | Accessibility and empty state |
| **Print stylesheet** | SellerPortal.Python `print.css` | The system has no print styles at all |
| Edit-avatar hover overlay | Configure.Client `origin/mockup/user-profile-form` | Unmerged branch |
| `.u-sticky`, extra color-utility steps | Configure/Web | Decide whether the semantic scales should get their steps back |
| Uncommitted typography and modal edits | Configure.Client working tree | Needed to match the current look |

### 4.2 Tier 2: Atlas patterns with no canonical equivalent (port to the new tokens and naming)

| Pattern | Atlas file | Why it's worth it |
|---|---|---|
| Popover (`has-popover`, `popover__title`) | `components/_popover.css` (also in Approvals) | The canonical system only has tooltips |
| Breadcrumb | `components/_breadcrumb.css` | The canonical system only has `back-link` |
| Skeleton / ghost loaders (`ghost-ch`, `ghost-5rem…`, `ghost-image--avatar`, `card--ghost`, `moving-gradient`) | `_ghost.css`, `_card.css`, `tokens/_animation.css` | The canonical system has spinners but no skeleton states, and `card--placeholder` is already used in markup |
| Checkbox (`form-group--checkbox`, icon checkbox/radio) | `base/form/_checkbox-radio.css` | The canonical system styles radios and toggles, not checkboxes |
| Fieldset, input-group, key/value inputs, form footer | `base/form/*` | Form layout primitives |
| Form-group sizes (`--sm/--md/--xl`), status states (`--success/--warning/--info/--danger`), help-text variants | `base/form/_form-group.css` | The canonical system has description and error only |
| Button `--outline`, `--rounded`, `--block`, `--pressed`/`--active` | `base/_button.css` | Missing variants and states |
| Segmented tag (`tag--segmented`, `tag__segment--*`) | `components/_tag.css` | Compound status chip |
| Card states `--selected`, `--hover`, `--inactive`, `--placeholder` | `components/_card.css` | Interactive-card states |
| `alert--primary`, `--warning`, `--centered` | `components/_alert.css` | Missing intents |
| Tab submenu (`tab-link--has-submenu`, `tab-link__submenu`) | `components/_tabs.css` | |
| Table `__actions`, `__indicator` | `base/_table.css` | Row actions and status indicator |
| Activity feed | `components/_activity-feed.css` | Generic timeline pattern |
| Master list (list/detail) | `components/_master-list.css` | SellerPortal.Python's "List - details layout" commit suggests the same need |
| Image gallery | `components/_image-gallery.css` | Overlaps media-carousel; merge rather than duplicate |
| Comparison table | `components/_comparison-table.css` | |
| Filter sidebar (`filter-group`) | `layout/_filters.css` | Faceted-search layout |
| Entrance animations `fade-in-scale-up`, `fade-in-slide-up` | `tokens/_animation.css` | Motion presets to pair with the easing tokens |
| Accordion `--card`, `tree-view` | `components/_accordion.css` | |

### 4.3 Already covered under another name (don't import)

| Atlas / Approvals | Canonical equivalent |
|---|---|
| `description-list`, `desc-list` | `kvp`, `table--kvp` |
| `popout-menu` | `menu-button` |
| `toggle-button`, `combo-button` | `toggle-tag`, `select-tile` |
| `flag` | `tag` |
| `form-group--stepper` | `form-group--number` |
| `layout-container__*` | `static-layout`, `golden-layout`, `navbar` |
| Atlas `flex--align-*` / `grid--col-*` | Canonical `flex--*` / `grid--*` modifiers (renamed) |
| `--spacing-xs…xxxl`, `u-m*-sm/md/lg…` | Numeric `--space-*` and `u-m*-{step}` |
| `--orange-*`, `--navy-*` raw colors | `--color-{hue}-{step}` plus the semantic layer |

### 4.4 Leave out
- **Product-specific:** `product-card`, `old-product-card`, `product-code-constructor`, `configurator`, `layout/_amp`, `layout/_campaign`.
- **Not part of the system:** `_subscriptions.css` is a pasted third-party pricing table with non-BEM class names.
- **Vendor material:** Comet Chat, MatBlazor and MudBlazor overrides, Google Maps controls, and all Font Awesome files.
- **DemandPortal:** everything.

---

## 5. Implementation examples (sources for documentation pages)

| Source | What it is | Generation | Use |
|---|---|---|---|
| Configure.Client Sass comments (25 partials) | Canonical markup snippets | Current | Primary source for component pages |
| Configure.Client `Components/` | Blazor wrappers: `FormGroupText`, `FormGroupTextArea`, `LoadingSpinner`, `MediaCarousel`, `CardSection`, `Navbar`, 10 modals, 12 cards | Current | "In Blazor" usage tabs |
| Configure.Client `Pages/Mockups/` (22 pages, 5,443 lines) | Full screens: cart, quote, PO form, chat, promo dashboard, price lists, user settings, skeleton | Current | Page patterns and screenshots |
| SellerPortal.Python `templates/` (layouts 4, components 20, mocks 28, pages 12, pdf 4, emails) | Jinja/HTML versions of the same components | Current | Framework-free examples; best fit for standalone docs |
| Atlas `Components/Shared/Styleguide.razor` (`/styleguide`, 951 lines) | Layout, grid, flex, forms, buttons, cards, dynamic table | Previous | Page structure for the new style guide; rewrite with current class names |
| Atlas `Components/Mockups/` (~80 pages) | Storefront, PIM, quotes, admin, auth screens | Previous | Before/after visuals for the case study |
| Configure Approvals `Pages/Demo`, Auto Submittals Sketch HTML, `_Resources/screen grabs` (4, Jun 2022) | Earliest prototypes | Origin | The case study's opening chapter |
| `NewPurchaseOrderEmail.razor` (2,405 lines, inline styles) and SellerPortal.Python email templates (incl. `*_inlined.html`) | The system translated to email-safe HTML | Current | An "email" chapter |
| SellerPortal.Python `print.css` and `templates/pdf/` | The system translated to print and PDF | Current | A "print" chapter |
| DemandPortal `Pages/Mocks` | Bootstrap/Blazorise | Not this system | Exclude |

---

## 6. Debt to fix during the merge

### 6.1 Classes used in markup but not defined
| Class | Likely origin | Used in |
|---|---|---|
| `flex--between` | Atlas naming (probably `flex--inline-between` today) | DocumentViewer, DragAndDropDocuments, DragAndDropImage |
| `u-mb-md`, `u-mt-xxl` | Atlas t-shirt spacing | DragAndDrop*, SeriesPriceList, UnitPriceList |
| `u-color-text-300` | Removed when text scale was trimmed | SupplierCard, ProjectDetails |
| `card--placeholder` | Atlas | DocumentViewer |
| `form-group__error-text` | Probably meant `form-group__error-message` | FormGroupTextArea, DragAndDrop* |
| `kvp__value`, `tile__text`, `chat__message-body`, `dashboard__tab`, `tab-container--border`, `form-group--readonly`, `config-list-group__title-value`, `product-link__text` | Hooks never styled | Various |

### 6.2 Token gaps
- **Shadows:** 60% adoption, 17 literal `box-shadow`s. **Colors:** 74 literals, most in `select-tile-list`, `menu-button`, `toggle-tag`, `buttons/_secondary`.
- **No z-index scale.** Values in use: 10×7, 1000×5, 2×3, 100×2, 15, 1, −1.
- **69 `!important`.**
- **Possible typo:** `warning-050` maps to `yellow-025`, the same as `warning-025` (`tokens/_colors.scss:127`).
- **Aliases that duplicate elevation:** `--box-shadow-*` and `--text-shadow-*` → `--elevation-*`. Pick one name.
- **Only two breakpoints, both desktop-first `max-width`.** No dark mode.

### 6.3 Contrast (WCAG 2.x, computed from token values)
| Pair | Ratio | Verdict |
|---|---|---|
| White text on `primary-400` (`button--cta`) | 3.09:1 | Fails AA for normal text; passes only for large/bold text |
| `text-025` on white (tag, tile, accordion, select-tile text) | 3.98:1 | Fails AA for body text |
| `warning-400` on white | 3.27:1 | Fine for UI shapes, not for text |
| Body text `text-100`, links `link-400` | 6.72, 5.24 | Pass |

---

## 7. Suggested merge order

1. **Freeze the baseline.** Commit or branch the 8 uncommitted files in Configure.Client (3 Sass files, 3 mockups, compiled CSS).
2. **Copy Configure.Client `Styles/` into `_DesignSystem/src`.** Drop `vendor/fontawesome` (Pro) and `vendor/mudblazor`; switch the icon token to Font Awesome Free or a placeholder set.
3. **Fold in Tier 1 (§4.1),** reconciling `button-group` with Atlas's version.
4. **Port Tier 2 (§4.2)** to numeric tokens, `:focus-visible` and current naming.
5. **Fix the debt in §6:** define or rename orphan classes, add a z-index scale, tokenize shadows, fix the contrast pairs.
6. **Build the docs site.** Use Atlas's style guide page structure, Sass comment snippets as canonical markup, and SellerPortal.Python templates as framework-free examples. Add email and print chapters.
7. **Sanitize for the case study.** Remove customer names and branding from templates and screenshots, exclude `nuget.config` and any secrets, and use only licensed assets.
