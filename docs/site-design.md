# Site design rules

These rules control the look and the structure of the documentation site. A prototype settled them in stage 1. The docs app in `site/` has them now, and `site/assets/site.css` is the reference implementation. `plan.md` records the decisions and their dates.

The site has two types of surface. The frame is all that the site adds: the top bar, the sidebar, the page text and the tables. An example is a piece of the design system that the site shows.

## 1. Principles

1. The frame is neutral. It uses white, greys and near-black only.
2. The brand colors of Configure show only in the live examples.
3. The examples are the subject of a component page. Before you add a section to a component page, make sure that it does not compete with the examples.
4. The frame and the system cannot change each other. Section 6 gives the method.
5. The site obeys WCAG 2.2 level AA.
6. The frame uses no component library and no UI framework.

## 2. Color

The frame has its own custom properties. Each one points to a gray token of the system. Do not use other colors in the frame.

| Property | Value | Use |
|---|---|---|
| `--site-bg` | `#fff` | Page background |
| `--site-surface` | `--color-gray-010` | Sidebar |
| `--site-sunken` | `--color-gray-025` | Inline code, code blocks, placeholders |
| `--site-rule` | `--color-gray-050` | Lines that divide content |
| `--site-rule-strong` | `--color-gray-300` | Borders of controls, link underlines |
| `--site-ink` | `--color-gray-900` | Text, primary action |
| `--site-ink-2` | `--color-gray-500` | Secondary text |

- The border of a control must have a contrast of 3:1 or more with its background. `--site-rule` is too light for a control.
- The primary action is a near-black fill with white text. It does not use the orange or the navy of the system.
- A link has the color of its text and an underline. The underline becomes darker when the pointer is on the link.

## 3. Type

- The typeface of the frame is DM Sans, the typeface of the system (`--ff-text`). Code uses DM Mono at weight 500 (`--ff-mono`).
- The body text is `--fs-300` with a line height of 1.6.
- All sizes come from the type scale of the system. The table gives each use.

| Text | Size | Weight |
|---|---|---|
| Home page headline | `--fs-700` | 700 |
| Page title | `--fs-600` | 700 |
| Section heading (`h2`) | `--fs-500` | 700 |
| Example heading (`h3`), page summary, home page lead | `--fs-400` | 700 for headings, 400 for text |
| Body text | `--fs-300` | 400 |
| Tables, captions, notes, small labels | `--fs-200` | 400 |

- A line of text is 68 characters or less (`--site-measure`).
- Headings have tight letter spacing and a line height of 1.15.
- The frame does not use the condensed italic heading style of the system. That style shows only in the examples.

## 4. Space and shape

- All space comes from the space tokens of the system (`--space-025` to `--space-500`).
- Radius and border width come from the tokens of the system.
- A thin line divides sections. The frame does not use shadows.
- A control that the user can press is 2.75rem high or more. The small copy button, at 2rem, is the only exception.

## 5. Layout

| Part | Rule |
|---|---|
| Top bar | 3.75rem high. It stays at the top of the window. It shows the site name and the primary links. |
| Sidebar | 16rem wide. It stays in view and scrolls independently. It has a filter field and all the pages in groups. |
| Page column | 56rem wide or less. |
| "On this page" list | Shows at the right of the page column when the window is 82em wide or more. |
| Home page | One column, 76rem wide or less, with no sidebar. |

- At 60em and less, the sidebar becomes a "Menu" disclosure below the top bar.
- At 30em and less, grids that have two columns become one column.
- No page scrolls horizontally at a width of 320 CSS pixels. A wide table scrolls in its own container.
- A page that is not written shows in the sidebar as text with the label "planned". It is not a link.

## 6. Example frames

- The frame loads `dist/configure-tokens.css` only. This file has the tokens of the system and none of its element or component rules.
- Each example renders in its own `iframe` that loads the full `dist/configure.css`. Thus the styles of the frame and the styles of the system cannot affect each other.
- The height of the `iframe` follows its content.
- A breakpoint in an example responds to the width of its frame, not the width of the window. A layout example must have a width control. The prototype does not have one.
- Links and forms in an example do nothing when the user operates them.

The `data-stage` attribute of the example sets the surface.

| `data-stage` | Surface |
|---|---|
| None | White, with a padding of 1.5rem |
| `app` | The dark background of the apps, with a padding of 1.5rem |
| `tall` | White, no padding, 26rem high. Use it for a modal or a drawer. |

Below each example, a closed "Code" disclosure shows the markup of the example and a "Copy" button.

## 7. Pages

### Home page

The order of the sections is:

1. Headline, lead paragraph and two links.
2. One live example with a caption.
3. The size of the work: four numbers. The site counts the components, the examples and the tokens from the source.
4. The apps that the system supported, each with a screen.
5. Links to the overview and the components.

The live example is the list and detail screen of the master list, with no row selected.

### Component page

The order of the sections is:

1. Title, with the source chip beside it, and the summary.
2. Examples.
3. Modifiers.
4. Accessibility.
5. Tokens.

The page has no other sections. It shows the component as it is. It does not show where the component came from, which apps used it or which decision changed it. It has no counts of use, and it does not tell the reader when to use the component (decisions of 2026-12-17 and 2026-12-18, `plan.md` section 1).

The source chip is at the end of the title row, centered on the title. It shows one path, or a folder and its number of files, or "N source files". The last form opens a list of the paths.

### History

The site has no page and no line about the history of the system: no audit page, no decisions page, no origin lines. Those records are in `docs/` for our own reference.

`conventions.md` gives the source files of the component page.

## 8. Text

- Reference pages obey `writing.md`.
- The home page and the Overview use the everyday voice. Section 9 of `writing.md` gives its rules.
- Each statement about the apps must come from the code of the apps or from a document that Ryan wrote. If you cannot find the evidence, do not make the statement.

## 9. Accessibility

- Each page has a "Skip to content" link as its first element.
- Each element that can get focus shows a focus outline: 0.125rem, near-black, with an offset.
- Each `iframe` has a title that names its example.
- Each table has header cells with a `scope` attribute.
- Text has a contrast of 4.5:1 or more with its background.
- Motion stops when the user asks the system for reduced motion.
- The current page has `aria-current` in the top bar and in the sidebar.
