# Plan

Where this project is going, what has been decided, and what is left. This file is the single record of the plan. Update it in the same commit as the work it describes: tick the box, add the decision, or move the open question.

Last updated: 2026-12-19 (the search for app screens, in "Start here next session")

## Start here next session

**"The apps it supported" has three screens for each app, in a carousel (2026-12-19).** Ryan asked for three or four screens for each app and a carousel. He approved the six screens and the carousel the same day. The two captions are new (2026-12-19, Ryan's choice): each starts with what the user of the app does, and the marketplace caption no longer has the name Atlas. Then stage 5.

- Marketplace (Configure.Client, markup from the running app): Promotion (`home-promotion-screen.html`, chosen by Ryan, with the Goodman brand; the media carousel is added by hand with `ac-condenser.png`, because this build of the app does not render it), Product assistant (`home-assistant-screen.html`, from `/mockups/chat`), Cart (`home-cart-screen.html`, from `/mockups/cart`).
- Seller tools (markup of `templates/mocks/` in SellerPortal.Python): Quote (`home-quote-screen.html`, chosen by Ryan), Orders (`home-orders-screen.html`), Order (`home-order-details-screen.html`, with the quote in its edit state).
- The pages are in `playground/` and the captures in `assets/images/home/`, each 1600 by 1000. All data is invented, and it tells one story: a buyer finds a Goodman condenser, and a seller makes a quote for it. Other screens that were considered: the quote form with the product assistant, Territories, Create a Promotion, the Purchase Order form, the price lists.
- The carousel is `shots()` in `site/index.11ty.js`, with `.shots` in `site.css` and the last part of `site.js`. It is a strip with scroll snap: with no script it scrolls with the pointer and the keyboard. The script adds the Previous and Next buttons and the name and number of the screen. It does not move by itself. Checked at 375px wide: one column, no overflow, the buttons are 48 by 32 pixels. Not checked with a screen reader (stage 5, the quality pass).
- To make a capture again: start the app (`configure-client`, port 7102, for the images and the logo) and the playground (port 4310), then capture the page in headless Chrome at 1600 by 1000.
- The images of other companies (Goodman logo and product photos, a photo of a person, a YouTube video) are in the two captures, and not as files of their own in this repository. Ryan chose this version over one with an invented brand (`playground/home-promotion-screen-generic.html`).

What is known:

- The portfolio (`~/src/portfolio/assets/images/case-studies/`) has about 45 Configure images. The Promotions page is the one in use for the seller tools. The others have placeholder text, gray blocks, an older typeface or the Atlas name.
- The apps have about 85 mockup views (`Atlas/.../Components/Mockups`, `Configure.Client/.../Pages/Mockups`, `Configure/Web/Pages/Mockups`). Three were rendered with `dist/configure.css` and none was good: the Atlas ones need the old layout styles of the app, and Order details has template tokens for its data. The Discover mockups link to logos and photos of other companies, which must not go on a public page.
- Not tried: screen grabs that Ryan may have.

Found on 2026-12-19:

- **Configure.Client runs locally.** It is a Blazor WebAssembly app, the private packages are in the local NuGet cache, and a build from September 2025 is in `bin/`. The launch config `configure-client` (in `configure/.claude/launch.json`) serves it at `http://localhost:7102` with `dotnet run --no-build`. The mockup pages are at `/mockups/<name>`. The pages that need the backend do not load: the backend is gone.
- Of its 17 mockup pages, only **Promotion details** (`/mockups/promotion-details`) has sample data: a product, three suppliers with prices, tags, a promoter, a video and four related products. It is the richest screen found. It shows an error dialog (a call to the Flask backend fails) that must be removed for a capture. It has the Goodman name, logo and product photos, a photo of a person ("Steve Smith") and a YouTube video of another company: Ryan must decide if those can be public or must be replaced.
- The other 16 mockup pages (cart, quote details, orders, order details, chat, price lists, purchase order form) have the layout and template tokens such as `[order_id]` for the data.
- **The mock pages of the Flask seller portal render with no app.** `SellerPortal.Python/templates/mocks/*.html` are Jinja templates with a layout and a navbar. With Jinja 2 and a stand-in `session`, and with `dist/configure.css` in place of `site.css`, each page renders correctly: orders, order details, quote details, the quote form with the product assistant, the promotion form, territories, chat. They also have template tokens for the data, so a capture needs sample data written into a copy.
- The apps have an install screenshot in `wwwroot/screenshot-wide.webp` (1280 by 720). Configure.Client: the Promotion details page with a product photo. SellerPortal.Python: the Orders page with real data, which includes the email addresses of two people. They are too small for the home page, but they show how the real screens looked.
- Two versions of the Promotion details screen are in `playground/` (2026-12-19; Ryan chose the first): `home-promotion-screen.html` (the page as the app renders it, with the Goodman brand; its images and video load from the running app and are not in this repository) and `home-promotion-screen-generic.html` (an invented brand, Northline, a promoter with no photo, and drawings from `home-promotion-assets/`). Each is the markup of the app with `dist/configure.css`. View them with the `design-system-playground` server (port 4310). No screen on the home page is changed until he chooses.
- The supplier cards in that screen fill their container with the stylesheet of the system. In the app they shrink to their text: `.form-group` has `place-items: start`, and the app does not have the `place-items: normal` that the merge put in the `choice-card` mixin. The app is not changed.
- The portfolio images were reviewed again: none is better than the two in place. The four screen grabs in `configure/_Resources/screen grabs for prototype/` are from 2022 and show the old sidebar layout and the logos of other companies.

## 1. Where we want to end up

A public documentation site for the Configure design system: the one place where the whole system is on display. Before this project the system lived inside the apps, in several copies, and there was no good way to see it.

The aim, restated by Ryan on 2026-12-18:

- The site is the **canonical record of the design system**. It is not a record of this project.
- It shows the **breadth** of the system and its **quality, scalability and maintainability**. The reader must come away impressed with what was built.
- It must **never read as a post-mortem or a salvage job**. That cheapens the work. A page shows the system as it is. It does not show where a class came from, which app used it, what a merge changed, or which decision shaped it.
- The story of the work (the audit of the apps, the merge into one source, the decisions) belongs to the **portfolio case study** (stage 6), told one time, as the system at work. The records for it stay in `docs/` as our own reference.

The site has two jobs, in this order:

1. **Reference and showcase.** Each part of the system has a page: live examples, the markup to copy, modifiers, accessibility notes and the tokens it uses. The reference is complete. Completeness is the proof of breadth.
2. **Portfolio evidence.** A portfolio reader who follows the link from the case study sees the scale and the quality of the system in about two minutes. The home page does this job.

The source files are the documentation. The site renders them and nothing is written twice.

| Page type | Generated from |
|---|---|
| Component, form, layout and utility pages | `examples/<group>/<name>.html` (`@component`, `@summary`, `data-example` metadata) and `examples/<group>/<name>.md` (Modifiers, Accessibility) |
| Foundation pages (color, typography, spacing, elevation, motion) | `examples/foundations/*.html`, and in stage 3 `src/tokens/*.scss` |
| Overview | Written for the site, in the everyday voice |
| "How it is built" | `examples/overview/how-it-is-built.md` |

Not on the site: `docs/provenance.md`, `docs/merge-analysis.md`, `docs/button-audit.md`, `playground/decisions.html`, `examples/used-in.json` and the `@source` line of each example. They are internal records.

### Home page

In order:

1. **Headline** (working copy below).
2. **Stats strip.** About 25,000 lines of hand-authored CSS and SCSS and about 450 Blazor views and components (the Configure suite, 2020 to 2025), plus counts of components, examples and tokens generated from the source at build time.
3. **The apps it supported.** Real screens from the Configure marketplace and the seller tools, showing the same components in different products.
4. **Ways in:** the overview and the components. (Was "the story, the decisions, the components" until 2026-12-18.)

Home page copy, approved by Ryan 2026-12-16. On 2026-12-18 he removed "starting the week I replaced Bootstrap in the first prototype" from it and from the Overview. It is first person, in the voice of the portfolio. The full text is in `site/index.11ty.js`.

> **The design system behind the Configure suite.**
> I built this system in code across five years of work on Configure. It grew into the tokens and components behind the Configure marketplace and its seller tools, and it let me design in the browser alongside three engineers and ship without a handoff from Figma.

The Clipboards line, the "Where to go next" list and the page's meta description still have their first-draft wording. The card for the Overview in that list has its new wording (2026-12-18).

### Component page

Summary, then each example as a live preview in an isolated frame with a show-code toggle and copy button. Below that: modifiers, accessibility notes and the tokens it uses. The header has the title, the source chip beside it, and the summary. The page has no origin lines, no decision links, no usage counts and no "when to use" section (decided 2026-12-17 and 2026-12-18).

### Writing style

Two voices, by section:

| Where | Voice |
|---|---|
| Component, token, guideline and utility pages; example summaries and notes; usage guidance | ASD-STE100 Simplified Technical English, Issue 9, as the guide |
| Welcome page and Overview | Everyday voice, matched to the portfolio, résumé and experience profile. Needs Ryan's approval |

The specification is at <https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf>. It is copyrighted, so keep any local copy out of this repo. The working rules for this project are in [`writing.md`](writing.md). They are a summary in our own words. The local copy of the specification is in `configure/_Resources/`, outside this repo.

### Navigation

A left sidebar grouped as Overview, Foundations, Components, Forms, Layouts and Utilities, plus search. The Overview group has two pages: Overview and "How it is built". There is no Guidelines group (2026-12-18). The top navigation has no link to a decisions page.

## 2. Decisions

| Date | Decision | Outcome |
|---|---|---|
| 2026-12-18 | Aim of the site | The canonical record of the design system, on display. Reference and showcase first, portfolio evidence second. Never a post-mortem or a salvage job. See section 1. This replaces "Audience" and "Relation to the portfolio" of 2026-12-16 where they differ |
| 2026-12-18 | History is off the site | No "Came from", "Used in" or "Shaped by" lines, no decision numbers, no counts of uses, no "Not used" marks, no "Exceptions" parts, no link to a decisions page. The records stay in `docs/` for our own reference. This replaces the "Used in" part of "Evidence from the apps" (2026-12-17) |
| 2026-12-18 | Story section | Replaced by a short Overview: what the system is, how it is organized, and the apps it ran. The audit, the merge and the decisions are told in the portfolio case study, not on the site |
| 2026-12-18 | Top bar | The name of the site (the link to the home page) and the search field. No "Components" link: one link is not a navigation, and the sidebar and the home page lead to the pages. Ryan's decision |
| 2026-12-18 | Generator | Eleventy 3. The site is files in and static pages out, with no interactive part that needs a framework. Astro adds a component format and a bundler for a strength that the site does not use. A build script of our own has no dependency, but it is a tool that only this project has. The example files are read with no HTML parser: each section starts and ends at the start of a line |
| 2026-12-18 | Sass modernization | Not done. The Sass keeps the syntax that it was written in (global `map-get`, declarations after nested rules), because the source is a record of the system as it was made. A change of syntax gives the same CSS and shows only in the source. The system compiles with Dart Sass 1.80 and does not have to move to Dart Sass 3. In public copy, say that the style and the time are kept, not that each line is as it was: the merge fixed defects and changed some names. Ryan's decision |
| 2026-12-18 | Where the utility classes are | Each utility class is on a page of the Utilities group, because a reader looks for a utility class there. A foundation page shows the tokens and links to the utility page. Ryan's decision |
| 2026-12-18 | Fallback icon color | Keep `--color-info-100` on `--color-info-025` (2.0:1), as in the apps. The icon is a quiet placeholder and does not give meaning: the name or the caption is adjacent. Compared with `--color-blue-300` (3.55:1) and `--color-info-400` (4.61:1) in `playground/options-fallback-icon.html`; the two look like solid icons, and no subtle step is 3:1 or more. Ryan's decision |
| 2026-12-18 | Flex alignment classes | Leave the six classes as they are: `flex--inline-start`, `--inline-between`, `--inline-end`, `flex--block-start`, `--block-center`, `--block-end`. 13 of their 175 uses in the app views are in a column (ten are `flex--block-center`), and a direction-aware class changes the look of those 13. `flex--inline-center` stays direction-aware. The Flex page says that the names are for a row |
| 2026-12-18 | `u-mobile-full-width` | Leave it: the name, and the medium breakpoint (65em or less). 41 views in the apps use the class at that breakpoint. A new breakpoint changes those layouts, and a new name breaks a name with that many uses. The Size page gives the breakpoint |
| 2026-12-18 | Offset class for all four edges | `u-inset-<step>`. The loop made `u--<step>`, with two hyphens, from the empty key of `$directions-list`. No view in the eight app repositories uses the old name. The 14 classes have the same declarations as before |
| 2026-12-18 | Base font size | `--base-fs` is `100%` at each screen width, so the page follows the font size that the user sets in the browser. It was a fixed `16px` at 1040px or more (18px in the first app) and `100%` below. With the default setting the size is 16px, as before |
| 2026-12-18 | Shadows and times that are not tokens | Leave them. Each has one use and is one effect, not a step of a scale: the shadows of the full-screen loading spinner and the modal overlay, the inset layers of the `glow-shadow` mixin (the mixin is the shared definition), the times of the loading spinner and of `tooltip--alert`. A token is for a value that a component can select |
| 2026-12-18 | Spaces that are not tokens | The four `1rem` values use `--space-100` (avatar in a menu button, key-value pair, two in the lists): the same size, so no change of look. Three stay as they are, because each was set by eye and the nearest step changes the look: counter padding `0.3rem`, the avatar in a counter `-0.3rem`, the loading spinner `50px` |
| 2026-12-18 | Tokens that no rule uses | Keep all ten: `--fs-700`, `--fs-800`, `--fs-900`, `--space-0`, `--space-700`, `--space-800`, `--elevation-500`, `--text-shadow-700`, `--inset-shadow-400`, `--inset-shadow-700`. They are the upper steps of complete scales, and a scale with gaps is weaker than a scale with steps that wait for a use |
| 2026-12-18 | Guidelines | No Guidelines group on the site. The writing rules are a standard for our own copy, not a part of the design system: `writing.md` and the prose lint stay as working tools. The conventions were planned as a "Contributing" page. The half that describes the system (structure, names, tokens, accessibility, build) is now one page, "How it is built", in the Overview group: it is the evidence for scalability and maintainability. The other half (the format of the example files, the page schema, the records, the old Atlas names) stays in `conventions.md`, off the site. The title of the page is a placeholder until Ryan confirms it |
| 2026-12-18 | Source of a page | A chip beside the title. One path, or a folder with a count, or "N source files" that opens a list |
| 2026-12-18 | Icons: Font Awesome Pro through a kit | The apps used Font Awesome 6 Pro, mostly the regular style. The preview pages load Ryan's Pro kit (a hosted script, version 6, web font), so no Pro file is in this repository. Each example icon has the style the apps used for that icon: 109 regular, 24 solid, 5 brands. An icon the apps did not use is regular. The CSS still uses only codepoints that Font Awesome Free has, so a Free user gets every icon that the styles draw. Before the site is public: lock the kit to the site's domain and to localhost, and tell the reader that the examples use Pro. Ryan's decision |
| 2026-12-17 | Tag text and border (decision 11) | All tag text at one darkness, about 6:1 on its tint. The default tag's border matches the color tags. The Archived status takes the default tag. Ryan chose L3 and then A2 of `playground/options-tag-chip.html`, and asked for the border |
| 2026-12-17 | CTA fills (decision 10) | Each intent has a CTA with a mid-tone fill, a white label and a dark arrow chip. Replaces the dark fills of decision 1. `orange-500` was adjusted to carry a white label. Ryan chose set 7 of `playground/options-success-cta.html`, then a chip three steps from the fill for each intent |
| 2026-12-15 | Nine visual design decisions | All applied. Log in `provenance.md` §7 and `playground/decisions.html` |
| 2026-12-16 | Audience | Portfolio reader first, full reference underneath. Superseded 2026-12-18: reference and showcase first |
| 2026-12-16 | Relation to the portfolio | Separate jobs. The portfolio case study is the short narrative and links here. This site's Story section is the long version. Superseded 2026-12-18: the site has no long version of the story |
| 2026-12-16 | Headline | Combines what the system made possible with the family of apps it ran. Copy must match the portfolio, résumé and experience profile |
| 2026-12-16 | Look | Neutral chrome: a plain white and grey frame. The system's color appears only in examples, token swatches and app screens |
| 2026-12-16 | Product names | "Configure marketplace" everywhere a reader sees it. Atlas was the original app's codename. Since 2026-12-18 it does not appear on the site (the Story section is gone); it appears in the internal records and, if Ryan wants, in the case study |
| 2026-12-16 | Repo | Public, so the case study can link to the source as well as the site |
| 2026-12-16 | Customer data | Not a concern. Configure, Inc. is no longer in business and had no real customers, so no anonymizing pass is planned |
| 2026-12-16 | Writing style | Reference copy follows ASD-STE100 Simplified Technical English (Issue 9) as its guide. The welcome page and the Story section use a more everyday voice to engage the reader |
| 2026-12-16 | Dictionary strictness | Follow every writing rule. Replace a word the dictionary rejects when it gives an alternative. Keep design-system terms as a listed set of technical names. No word-by-word check of every page |
| 2026-12-16 | Accessibility target | WCAG 2.2 AA for the site's own frame. Components follow the accessibility rules in `conventions.md` |
| 2026-12-16 | UI framework | None for the site's frame. It is built with native HTML and the system's own tokens. Web Awesome and the WAI-ARIA Authoring Practices are references for behaviour only. Pagefind (search) and Shiki (code highlighting) are proposed for stage 3 |
| 2026-12-17 | Evidence from the apps | No usage counts on component pages: no total and no "Uses in the apps" column. Counts from templates are easy to get wrong, and the portfolio reader does not read them. Each component page has one "Used in" line that names the apps. No evidence page for each component. The Button audit, which is done, becomes one Story page about how the conventions were measured. This replaces the per-component audit and evidence page of 2026-12-16 |
| 2026-12-17 | Blocks with no use in the apps | They keep their entry. The input group has styles in Atlas (a stub from 2021) and no markup in any app. It was finished in the merge and it stays |
| 2026-12-16 | Frame typeface | The system's own: DM Sans for text and DM Mono for code, with the system's spacing tokens and without its color. Compared with a plain system font on the prototype |

### Facts the copy must respect

- Scale numbers are "about 25,000 lines of hand-authored CSS and SCSS" and "about 450 Blazor views and components", attributed to the Configure suite, 2020 to 2025.
- Ryan was the sole designer and primary UI author alongside three engineers. Never "solo".
- Never claim one design system across every app. DemandPortal (Bid Day) runs on Blazorise with the Bootstrap 5 provider and does not load this system. Checked in code on 2026-12-16.
- The consumers are the Configure marketplace (Atlas, Configure/Web, Configure.Client), the seller portal (Blazor, then Flask) and the Approvals prototype, which never shipped.
- The Flask seller portal linked `site.css` straight from the Configure.Client deployment: one compiled stylesheet serving two stacks.
- The $1.5M in seed funding belongs to the Atlas proof of concept, not to the design system.
- No Font Awesome Pro files and no `nuget.config` in this repo, ever.

## 3. Stages

Work runs in this order. Stages 0 and 1 are done. The log of stage 2 keeps each item as it was written on its day, so some done items name things that were removed later the same day (the "Used in" line, the Exceptions parts): the later item says so.

### Stage 0: Foundation (done)

- [x] Merge every copy into one source (v0.1)
- [x] Resolve the nine open design decisions
- [x] Start the git repo
- [x] Agree the end state (section 1)

### Stage 1: Prototype

Settles the page design before the generator is built around it. Plain HTML in `playground/`.

- [x] Home page in neutral chrome: `playground/site/index.html`
- [x] Component page in neutral chrome: `playground/site/component.html`. One template renders all 30 example files. Button is the only page with guidance
- [x] Decide the chrome typeface: the system's own
- [x] Review and agree the design. Reviewed 2026-12-16 across several rounds: the page layout, the first-person home page copy, the home page's live example and the separate evidence page are Ryan's decisions. He asked for the guides after the last round

What the prototype established, for review:

- The frame loads `dist/configure-tokens.css` only: the system's tokens with none of its element or component rules. `scripts/build-tokens.mjs` writes that file as part of `npm run build`.
- Each example renders in its own iframe with the full stylesheet. A breakpoint in an example responds to the width of its frame, not the window, so the site needs a width control on layout examples.
- Page schema, revised after review (2026-12-16): guidance must rest on evidence from the apps, or it reads as contrived. Each component gets two files beside its example file:
  - `<name>.usage.json`, written by `scripts/usage-audit.py`. It counts how the six app repositories used the component: views, elements, modifiers, common labels and accessibility checks. The page shows it under "In the apps" with no hand-written text.
  - `<name>.md`, the guidance. Its sections are `## Conventions in the apps` (each convention beside its evidence), `## Where the apps did not agree` (no rule is set there without a design decision), `## Modifiers`, `## Accessibility` and `## Changes in the merge`, plus a `decisions:` line that links the page to the decisions log.
  - Superseded in part on 2026-12-17 (section 2, "Evidence from the apps"): the usage file, the counts and the evidence page for each component are not built for other components.
  - Page order, decided by Ryan 2026-12-16: the examples are the subject of the component page, and the evidence distracted from them, first above the examples and then folded at the end. The evidence now has a page of its own (`playground/site/evidence.html?c=<group>/<name>`, "Button in the apps"): use in each app, conventions, where the apps did not agree, changes in the merge. The component page is header, Examples, Modifiers (with one "Uses in the apps" column), Accessibility, Tokens. Its header has one line, "In the apps", that links to the evidence page.
  - `examples/components/button.md` and `button.usage.json` are the sample. The first draft of the Button guidance, written without evidence, had two rules that the apps contradict.
- The "Tokens" section of a page is generated from the component's partials. The "Came from" line is the `@source` tag.
- The home page counts its components, examples and tokens from the source. The app screens are placeholders.
- The home page's live example is the master list's list and detail screen with no row selected (`data-no-selection` on the figure removes the example's `aria-current`). Ryan chose it 2026-12-16, after he rejected the selected row, the product search layout, the activity feed, the comparison table, the line items table and the quote card.

The prototype was in `playground/site/`. It was removed on 2026-12-18, when the docs app in `site/` replaced it. To view the site: `npm run site:serve`, then open `http://localhost:4320/`.
- [x] Write down what the prototype settled, as two guides (2026-12-16):
  - Site design rules: `docs/site-design.md`
  - Page schema: "Component pages" in `docs/conventions.md` (the files of a component page, the usage file, the guidance file and its rules)

### Stage 2: Complete the source

- [x] Example pages for the 18 components without one (2026-12-17). Seven partials had an `EXAMPLE` comment. The markup of the others comes from the views of Configure.Client. All 48 example files have a page in the prototype
- Full scales for the intent colors: considered and set aside (2026-12-18). Each intent would get the 12 steps of a hue. That needs six new values for secondary and one for warning, and moves `primary-100`, `success-100` and `warning-100` in nine partials. Ryan chose each intent step for its look or its contrast, so the gaps stay. The Color page says that the scales are uneven on purpose
- [x] The danger CTA chip stays on `danger-800` (2026-12-18). `danger-700` was tried, to remove the 800 step, and committed (`0851155`). On the button the chip looked weaker (1.70:1 against the fill, not 2.17:1), so the step and the chip were restored. A change of `danger-700` to `red-800` was passed on: seven other rules use it for text. A `danger-400` fill with a `danger-700` chip was compared next to the primary CTA and passed on: the red is too near the orange. Ryan's decision. Decision 10 has the note
- [x] Token pages: Color, Typography, Spacing, Elevation and Motion are done (2026-12-18)
- [x] Elevation page (2026-12-18): `examples/foundations/elevation.html` and `elevation.md`. It shows the four shadows and their aliases, the three inset shadows, and the eight layers with the use of each. No rule uses `--elevation-500` (only through `--text-shadow-700`, which no rule uses), `--inset-shadow-400` or `--inset-shadow-700`. Three rules have a shadow that is not a token; the Exceptions part lists them
- [x] Spacing page (2026-12-18): `examples/foundations/spacing.html` and `spacing.md`. It shows the 14 steps with the number of uses of each, the flex and grid gaps, and the margin and padding classes. The source does not use `--space-0`, `--space-700` and `--space-800` outside the utility loops. Seven rules set a space that is not a token; the Exceptions part lists them
- [x] Typography page (2026-12-18): `examples/foundations/typography.html` and `typography.md`. It shows the four text typefaces, the nine sizes with the partials that use each one, the six headings, body text, and the text utility classes. The source does not use `--fs-700`, `--fs-800` and `--fs-900`. Headings 1, 3 and 5 use DM Sans, and 2, 4 and 6 use Barlow
- [x] Color page (2026-12-18): `examples/foundations/color.html` and `color.md`. It shows the seven hues, the eight roles with the hue step that each one points to, the six text colors with their contrast on white, the `u-color-*` classes, and the contrast rules from decisions 1, 2, 3, 10 and 11. Each swatch has its contrast with white, calculated from the built tokens. The swatches and the numbers are written into the file, so make the page again when a color changes. In stage 3 the generator makes them from `src/tokens/_colors.scss`. The source refers to a role token 373 times and to a hue token 70 times
- [x] Motion page (2026-12-18): `examples/foundations/motion.html` and `motion.md`. It shows the multiples of `--transition-duration` that the source uses, the eight easing curves with the partials that use each one, two transitions, a link to the Animations page, the two times that do not use the token, and the reduced motion rule. The source uses four of the eight curves. In the prototype, a file in `examples/foundations/` gets a link in the Foundations list, names its partials with `@partials`, and has no "Tokens" part. The guidance file of a page can have an `## Exceptions` part
- [x] Read ASD-STE100 Issue 9 and write the working rules for this project: [`writing.md`](writing.md)
- [ ] Finish the list of technical names in `writing.md` as new terms come up
- [x] Tooltips that a container or a frame cut off (2026-12-18). Tooltip placement now comes from custom properties, so `tooltip--end`, `tooltip--start` (new) and `tooltip--bottom` (new) work on each element that has a tooltip. Before this, `tooltip--end` had no effect on an icon button. An open accordion no longer hides its overflow. The site gives a frame room above a tooltip in its first row. All 56 tooltips in the examples were measured
- [x] `flex--inline-center` centers a row (2026-12-18). It had only `align-items: center`, which is correct in a column and is the 4 uses in the apps. A row now also gets `justify-content: center`. The column rule is not changed. Ryan's decision
- [x] Counters on the corner of an element (2026-12-18). The Counter page has a section for the counter on a button, a tag and an avatar, with the meaning of each from the apps. `tag__counter` and `avatar__status-flag` came over from Configure Approvals. `counter--success` follows the default counter (fill 050, border 400; text 8.6:1), which closes the contrast question. `--counter-size` sets the size, so an avatar fits in a counter. `tag__counter` is centered on the corner; the app's offset put it on the last letter. Ryan chose a section on the Counter page, not a new component
- [x] More space between a card title and tabs in a card header (2026-12-18). The apps pulled the tabs 0.5rem up, which left 9px. The pull is removed and the space is 17px. Only mockups used the combination. Ryan's decision
- [x] Tags keep their own height in a tag container (2026-12-18). The container had no `align-items`, so a small tag became as high as the removable tag in the same row. The container now has `align-items: center` and `list-style: none`, which removes the bullet of a tag in a list item. `tag--sm` stays 4px lower than the default tag, with the same text size. Atlas had a 2rem default tag and a 1.5rem small tag; Configure.Client made the default tag 1.5rem. Only Atlas uses `tag--sm`. Ryan's decision
- [x] The arrow chip of a CTA button is at the end of the button (2026-12-19). In a button that is wider than its content, the label and the chip were centered as one group. The chip now stays at the end, and the label is centered in the space before it. A button of its own width has the same width as before. `button-cta-arrow` in `src/tokens/_mixins.scss`. Ryan's decision
- [x] Smaller fixes from the review of the example pages (2026-12-18). The chevron in a config list scroll button is centered. A dashboard icon is centered on the first line of its title (`1lh`). The last row of a master list in a card follows the card's corners. The site gives a frame room for an open popover. The full screen loading spinner example has a page behind it, so the blur shows. A section card title is `h3.card__title` in all examples (see `docs/conventions.md`)
- [x] Select arrows stay visible on a focused select (2026-12-18). The reset lifts a focused element to `--z-raised`. A select is a grid item, so the lift applied and the field covered its arrows. The arrows now use `--z-control`, the layer of `form-group__icon`. The lift came from SellerPortal.Python only, so the merge brought the bug to selects from Configure.Client
- [x] The counter stays in a small button (2026-12-18). `button__counter` had a pull of `--space-100` into the end padding, which is correct for the default padding (`--space-150`). `button--sm` has `--space-050` of padding, so the counter went 8px past the edge. `button--sm` now sets `--button-counter-pull` to `--space-025`. The apps have the same bug
- [x] `button__counter` is placement only (2026-12-18). It had its own dark look (24px, white text on `text-050`), apart from the counter component. Atlas and Configure Approvals wrote `counter` with it in all 35 uses, where it only set the position. The one use without `counter` is a cart button in Configure.Client that is commented out. The look now comes from `.counter`: write `class="counter button__counter"`. The primary button's counter fill is removed. The Filters and Cart examples changed from the dark counter to the default counter (20px). Ryan's decision
- [x] The Filter layout page shows the wide layout and the small-screen layout (2026-12-18). The frame was narrower than 1040px, so the page showed only the small-screen layout. An example can now set `data-width`: the site gives the frame the width of that screen and makes it smaller to fit. "Product search" has `data-width="1280"`. A new example, "On a small screen", shows the Filters button. The button is in the title row with "Clear all filters"; before, it had a row to itself. The drawer and its button are a decision of this system (decision 8), so no app view shows a position for the button
- [x] The filter sidebar follows the corners of a card (2026-12-18). The white fill of the sidebar went past the round corners at the start side. The sidebar now takes `--filter-layout-radius`, which a filter layout that is the only child of a card sets to `--border-radius-700`. Below `medium`, where the sidebar is above the results, the two top corners are round
- [x] The Animations page shows the animations of the components (2026-12-18). A sweep of the `@keyframes` rules in the apps found 21 animations in the four source apps, and the system has all of them. The page showed only the two utilities. It now has a part, "Animations in components", with 13 examples: alert, accordion, chat message, confirmation tooltip, modal and side panel (open and close), navigation drawer, loading spinner, skeleton, activity feed celebration and page content. The site has three new options for an example: `data-heading` starts a part of the page, `data-page` adds a link to a component page, and `data-replay` adds a Replay button. DemandPortal has two animations that are not in the system (`.fade-in`, `.alert.animate-in-out`); it is not a source app. Ryan's decision
- [x] Image fallback wherever a component shows an image (2026-12-18). Gallery thumbnails and select tile images now use the `img-fallback` mixin. Avatar, product tile and media carousel had it. Fallback examples are on the Avatar, Product tile, Media carousel and Chat pages. The navbar logo has none
- [x] Add `scripts/check-prose.mjs`: a lint for the countable rules (sentence and paragraph length, contractions, semicolons, Latin abbreviations, the words to replace). Run it with `npm run check:prose` (2026-12-17). The 18 new example files pass. The older reference copy has 40 findings in 18 files
- [x] Bring the reference copy that the reader sees in line with those rules: the `@summary` and `data-description` text in the example files (2026-12-18). The lint has no findings in `examples/`. `docs/conventions.md` is not on the site and stays as it is
- [x] "How it is built" page (2026-12-18): `examples/overview/how-it-is-built.md`, a text page with a title and a summary in its front matter. Parts: Structure, Names, Tokens, Accessibility, Build and checks. The prototype has a small renderer for it (`textPage` in `site.js`). The Guidelines group is removed from the sidebar
- [x] The source of a page is a chip beside its title (2026-12-18, Ryan's decision). The one-row "Source" table below the summary looked like an afterthought. A page with one partial shows its path. A component with a folder of partials shows the folder and the number of files. A page with several partials shows "N source files", and the chip opens the list (click outside or Escape closes it). The chip is centered on the title, has one height (23px) on each page, and goes below the title on a small screen. In stage 5 the chip can become a link to the file on GitHub
- [x] The site has no link to the Decisions page (2026-12-18, Ryan's decision). The decisions record is for our own reference while the system is built, and the reader does not see it. Removed: the link in the top navigation of each page, the link in the Story list of the sidebar, and on the home page the link "See the design decisions" and the card "The decisions". `playground/decisions.html` and `provenance.md` stay as internal records. Do not publish `decisions.html` with the docs site (stage 5)
- [x] No "Shaped by" line and no decision numbers on a reference page (2026-12-18, Ryan's decision). The site is the canonical record of the design system, not of this project. The `decisions:` line is removed from `button.md`, `color.md` and `typography.md` (it named decisions 1, 2, 3, 10 for Button; 1, 2, 3, 10, 11 for Color; 4, 5 for Typography). `provenance.md` and `playground/decisions.html` keep the decisions
- [x] The Button guidance describes the button as it is (2026-12-18, Ryan's decision). `button.md` keeps Modifiers and Accessibility, with no figures from the apps. "Conventions in the apps", "Where the apps did not agree" and "Changes in the merge" moved to `docs/button-audit.md`, and `button.usage.json` to `docs/button-audit.json`, for the Story page. The "In the apps" page (`playground/site/evidence.html`) is removed with its code: no page had a link to it. It is in the git history
- [x] No "Exceptions" parts on the token pages (2026-12-18, Ryan's decision). Spacing, Elevation and Motion listed the rules that do not use a token. The lists are in the open questions below. `elevation.md` had only that part, so the file is removed
- [x] No "Not used" marks and no counts of uses on the token pages (2026-12-18, Ryan's decision). Typography, Spacing, Elevation and Motion show each token with its size or look and what uses it; a token with no use has no note. The open question about the removal of those tokens keeps the list
- [x] No "Came from" and no "Used in" line on a reference page (2026-12-18, Ryan's decision, later the same day). A reference page shows the component as it is. The site must not read as a post-mortem or a salvage job: it shows the breadth, quality, scalability and maintainability of the system. The history (`@source` in each example, `examples/used-in.json`, `provenance.md`) stays in the files, for the Story pages. "Source" stays, because the reader can open that file. Five example descriptions that named old Atlas classes were changed for the same reason. This replaces the "Used in" part of the decision of 2026-12-17
- [x] The data for "Used in", for each component, form and layout page (2026-12-18). `scripts/usage-audit.py` is rewritten: it takes the classes of each example's markup, keeps those that the partial defines and that have the name of the component, and looks for them in the view templates of the six app repositories. It writes `examples/used-in.json` (apps only, no counts), and the page reads that file. It looks also for the names from before the merge (`FORMER` in the script, from `provenance.md`): the apps wrote `ghost`, not `skeleton`. 46 of 47 pages have a line. The input group has none: no app has its markup (decision of 2026-12-17). The checkbox, radio, number, file and toggle partials style only their classes, so a bare `input type="checkbox"` in an app does not count. The script that wrote `button.usage.json` is in the git history
- [x] Guidance files (2026-12-18): 52 files in `examples/`, each with `## Modifiers`, `## Accessibility` or the two. Each row and bullet is from the Sass or the example markup. Four independent checks compared every statement with the source, and the corrections are in. A page with no modifier and no attribute in its markup has no file: fieldset, input group, radio, kvp, media player, and the new layout and utility pages except Navbar, Flex, Grid and Display
- [x] Revise `docs/site-design.md` and the "Component pages" section of `docs/conventions.md` to the decision of 2026-12-17, and change the prototype to match (2026-12-17)
- [ ] Correct the origin of the input group in its `@source` line and in `provenance.md`: an unused stub in Atlas, finished in the merge. Low priority since 2026-12-18: the site does not show the origin
- [x] Pages for the parts of the system that had none (2026-12-18). Thirteen pages, each with markup from the apps' views:
  - Layouts: Navbar (default, small screen, menu drawer), Golden layout (three, two and one column), Static layout
  - Components: Lists, Horizontal rule (default, with a label)
  - Forms: Validation errors (the Blazor validation summary, the error summary with links), with an Accessibility part
  - Utilities: Display, Flex, Grid, Container, Position, Size. Flex and Grid have a Modifiers table
  - Integrations (a new group, last in the sidebar): DataTables. The example is the markup after the plugin runs, with the stylesheet of the plugin from its CDN
  - The frames have new options for these pages: `data-stage="page"` and `"tall-page"`, `data-height`, `data-body-class`, `data-styles`, a tall frame at a `data-width`, and `@partials` on any page. `conventions.md` gives them
  - Lists and Horizontal rule are in the Components group. They are defaults of elements, from `src/base/`: move them if Ryan wants a different group
  - The logo in the navbar examples is `assets/images/configure-icon.png`, the icon. The apps used `images/logo.png`, which is not in this project
- [x] Six fixes from the checks of the guidance files (2026-12-18):
  - `tab-container--noscroll` is after the medium rule, so it has its effect on each screen size. The apps have it only in one line that is a comment
  - `_select-tile-list.scss` had two copies of the avatar rules. The copy with `select-tile--add` is removed: no app uses that class, and each tile avatar shows "Add to List" by default, as before. The guidance no longer lists `select-tile--add`
  - `card--stretch` has its effect in the static layout. No app has the two together
  - Table example: `aria-label` on each `td` (the label on a small screen) and `aria-hidden` on the icons
  - Loading spinner example: `aria-hidden` on `loading-spinner-grid`
  - Chat example: each avatar image has an empty `alt` and `role="presentation"`, because the title of the message names the sender
- [x] Footer rows of a table have one height (2026-12-18). The seller app removed the bottom padding of each footer row but the last, and its rule to remove the line between them did not win here, so the rows looked cut. The two rules are removed: a footer row has the padding and the line of the other rows
- [x] Pages for the color, margin and padding, and text utilities, in the Utilities group (2026-12-18): `utilities/color`, `utilities/margin-and-padding`, `utilities/text`. The foundation pages (Color, Spacing, Typography) keep a heading with one sentence and a link to the utility page, and no example of the classes
- [x] Clean the system where a page would show an inconsistency (2026-12-18). Each question is closed, and the decisions table in section 2 has the result of each: the tokens that no rule uses, the spaces, shadows and times that are not tokens, the base font size, `u-inset-`, `u-mobile-full-width`, the flex alignment classes, the fallback icon color. The 17px between a card title and tabs stays
- [x] Sass modernization: not done, by decision (2026-12-18). The source keeps the syntax of the time. The "How it is built" page gives the compiler version, Dart Sass 1.80
- [x] Replace the invented `ridgelinemech.com` addresses in examples with `example.com`, in case the domain is real (2026-12-18)

### Stage 3: Docs app build

- [x] Choose the generator: Eleventy 3 (2026-12-18). Ryan's decision
- [x] Page templates from the agreed prototype (2026-12-18). The docs app is in `site/`: `_lib/source.js` reads `examples/` and `src/`, `_lib/render.js` writes the HTML, `pages.11ty.js` makes one page for each example file and text page, `index.11ty.js` is the home page, `assets/` has the stylesheet and the two browser scripts. `npm run site` builds to `_site/`. `npm run site:serve` serves it on port 4320. Each link is relative, so the site works at any address (not tested below the top of a host)
- [x] Component pages generated from `examples/` (2026-12-18). On 12 pages of different kinds, the headings, the number of examples, the height of each frame, the tokens and the sidebar are the same as in the prototype. The examples are in the HTML at build time, in the `srcdoc` of each frame. The browser script gives each frame its height
- [x] A page of all tokens, generated (2026-12-18): "All tokens", the last page of the Foundations group. It lists the 208 tokens of `dist/configure-tokens.css`, which the build makes from the Sass, in nine parts. A color has a swatch, and a size in rem has its size in pixels. The five foundation pages stay as they are, written by hand in `examples/foundations/`
- [x] Render the text pages of the Overview group (`examples/overview/*.md`) in the generator (2026-12-18)
- [x] Code highlighting with Shiki at build time (2026-12-18). `site/_lib/code.js` uses Shiki 4.6 with a theme of custom properties, and `site.css` gives them values from the tokens: tag names and attribute values `--color-blue-600` (8.62:1 on the background of the code), attribute names `--color-gray-900`, the other text `--color-gray-500` (6.52:1). No script for it in the browser. The Copy button copies the code as it is written
- [x] The prototype in `playground/site/` is removed (2026-12-18). The docs app replaces it. The git history has its four files
- [x] Search index built at generation time (2026-12-18). Pagefind 1.6 makes the index after each Eleventy build (`eleventy.after` in `eleventy.config.js`), from the 70 pages that have `data-pagefind-body`. The home page is not in the index. The search field is in the top bar of each page and uses the Pagefind API with the site's own HTML and tokens, not the Pagefind UI. A result shows the title, the group and an excerpt. Down, Up and Escape work in the results. The script of Pagefind loads when the field first gets the focus. The page filter of the sidebar stays. Not checked on a small screen
- Removed 2026-12-18: "Provenance line per component, from `@source` plus a new tag linking to a design decision"

### Stage 4: Overview and home content

- [x] Home page: headline, stats, ways in. **Approved by Ryan 2026-12-18** (the third draft, in `site/index.11ty.js`). The two screens of "The apps it supported" are a different item. Ryan's brief for it (2026-12-18): no first person and no marketing language; state plainly what the Configure suite is and why the system is an accomplishment; stress flexibility, scalability and maintainability; look again at the stats; speak to the audience (my working assumption, not confirmed by him: hiring managers, design leaders and the engineers on a hiring loop). The page now has: a plain headline and lead, a credit line, the live example, three parts (Flexible, Scalable, Maintainable) with two measured numbers each, a shorter "The apps it supported", and the two cards. The stat "About 25,000 lines" is removed. New numbers are counted at build time in `measures()` in `site/_lib/source.js`: Sass files, references to a token outside the token files, and the size of the compiled CSS with gzip. "About 450" comes from the apps and is not counted here. Do not write that every color comes from a token: about 90 color values in the components and base styles are written directly. The live example under the headline is a panel of foundations (color, type, space, motion), which Ryan asked for in place of the list and detail screen. At his request the gray row has no step 010, so each hue shows 12 steps; the type part is a lockup of heading 1, heading 4 and body text (his choice of sizes); and the eight easing curves replace the four shadows, which he found weak. The curves are still graphs, drawn from the cubic-bezier values: he found moving dots too busy: it is made in `site/_lib/foundations.js` from `dist/configure-tokens.css` and the samples of the Typography page. The Overview has no first person since 2026-12-18: its two sentences with "I" were reworded at Ryan's request, to match the home page
- [x] "The apps it supported": better screens (2026-12-19, see "Start here next session"). `seller-promotions.png` is removed also. The marketplace screen is the Promotion details page since 2026-12-19; the text that follows is about the screens of 2026-12-18, and `marketplace-search.png` is removed. Two screens are in place since 2026-12-18, in `assets/images/home/`. `seller-promotions.png` is a copy of the Promotions page from Ryan's portfolio (`~/src/portfolio`, case study supplier-promotions, which is public). `marketplace-search.png` is not a capture of the app: it is the navbar example and the "Product search" example of the Filter layout page, inside the page container, with eight more product tiles and shorter filter labels, rendered with `dist/configure.css` in headless Chrome at 1600 by 900. Its source is `playground/home-marketplace-screen.html` (it needs the site on port 4320). Ryan chose to keep a composed screen, after three mockups of the apps did not render well, and asked for the cleanup of its widths
- [x] Overview page (2026-12-18): `examples/overview/overview.md`, approved by Ryan. Parts: What it is, What's in it, How it works, Where it was used, Where to start. It took three drafts. Ryan rejected the second, which followed his cover letters, and asked for the voice of his portfolio site (`~/src/portfolio`, outside this repo): describe the thing first, in short plain sentences, with little about his role. He removed the line about Bootstrap and asked that "How it works" say that the source is Sass, compiled to CSS, and that a component is semantic HTML with BEM class names. Its facts about the apps are the ones of the home page. A text page can have `**bold**`, a link `[text](group/name)`, and a count that the build makes, such as `{{tokens}}` or `{{components}}`
- [x] The card "The story" on the home page is "Overview", with a link to the Overview page and the text "What the system is, what's in it and how it works." (2026-12-18, approved by Ryan). The sidebar group is "Overview". A third card, "The foundations", is between the two (2026-12-18, at Ryan's request): it opens the Color page
- Removed from the site 2026-12-18, kept as material for the case study (stage 6): Story pages on the audit, the merge and the evolution from Atlas to Configure; the Story page from the Button audit (`docs/button-audit.md`, `docs/button-audit.json`: how the conventions were measured in 492 views); decision pages from `playground/decisions.html`

### Stage 5: Launch

- [ ] Make the repo public. It exists as a private backup since 2026-12-16: `github.com/arthurra/configure-design-system`, with `main` and `v0.1` pushed
- [ ] Choose hosting and publish the site
- [x] Quality pass on the site's own frame: responsive layout and accessibility (2026-12-19). All 73 pages were loaded at 375, 768 and 1280 pixels: no page is wider than the screen. The axe-core rules for WCAG 2.0, 2.1 and 2.2, levels A and AA, were run on the frame of each page at 375 and 1280 pixels. One finding: on a small screen a table scrolls sideways and the keyboard could not reach it (7 pages). `site.js` now gives the wrapper of a table the focus, a role and a label while it scrolls. After the fix the rules have no finding. Not checked: the examples in their frames (they are the components, not the frame), a screen reader, and the keyboard order by hand
- [ ] Final check for secrets and licensed assets before the repo is public. A first check is done (2026-12-19) on the 280 tracked files and on the git history: no key, token, password, private key, `nuget.config`, font file or Font Awesome file, and no email address but those at `example.com`. Do it again on the day that the repo becomes public. Found, for the decision on what the repo contains:
  - The six captures in `assets/images/home/` show the Goodman logo and product photos, a photo of a person and a frame of a YouTube video. Ryan chose this (2026-12-19).
  - `playground/home-promotion-screen.html` has the name "Steve Smith", a link to a manual on `hvacdirect.com` and the address of the YouTube video.
  - The id of the Font Awesome kit is in `site/_lib/render.js` and in eight playground files. It is public by design, and the kit must be locked to the domain of the site.
  - `.impeccable/config.json` (settings of a tool), `docs/legacy/Colors.cs` (a file of the first app) and a comment in `src/components/_media-carousel.scss` with the address of a photo on Unsplash.
  - The examples load their placeholder images from `placehold.co`, and the fonts from Google Fonts. If `placehold.co` does not answer, the examples show the image fallback of the system.
- [ ] Decide what the public repo contains (section 5), and act on it before the repo is public
- [ ] The source chip becomes a link to the file on GitHub, if the repo is public
- [ ] Lock the Font Awesome kit to the site's domain and to localhost

### Stage 6: Portfolio case study

- [ ] Write the case study in `~/src/portfolio/_case-studies/`, linking to the site and the repo. It is the one place for the story of the work: the audit, the merge and the decisions. Material: `docs/merge-analysis.md`, `docs/provenance.md`, `docs/button-audit.md`, `playground/decisions.html`, `examples/used-in.json`. Tell it as the system at work in the apps
- [ ] Screenshots of the live site

## 4. What Ryan needs to supply

| Item | Needed by | Notes |
|---|---|---|
| Reactions to the prototype | Stage 1 | The page design is his decision |
| Screens of the Configure marketplace and seller tools | Stage 4 | Existing screenshots, or confirmation that the old apps can run locally |
| The go-ahead to make the repo public, and a hosting choice | Stage 5 | The private repo exists. Each push needs his go-ahead |
| A read of the case study for accuracy | Stage 6 | Only he knows what happened |

## 5. Open questions

| Question | Needed by | Notes |
|---|---|---|
| What does the public repo contain? | Stage 5 | `docs/provenance.md`, `docs/merge-analysis.md`, `docs/button-audit.md`, `playground/decisions.html`, `examples/used-in.json`, the `@source` lines and this plan are the whole history of the project. No link on the site does not hide a file in a public repo. Options: keep them public, move them out before launch, or keep the repo private and publish only the site (then the source chip is not a link) |
| Do the color, margin, padding and text utilities each need a page? | Stage 2 | Each has a part on a foundation page. Display, flex, grid, container, position and size have a page since 2026-12-18 |
| The classes `nav-link` and `nav-list-item` are in the navbar markup of the apps and have no styles. | Stage 2 | The Navbar example leaves them out |
| Two home page facts to confirm | Stage 4 | "The week I replaced Bootstrap" is from the proof-of-concept case study. "Kept them looking like one product" is an inference drafted for Ryan |
| Hosting | Stage 5 | GitHub Pages is the obvious fit for a public repo |
| Do the old apps still run locally, for screenshots? | Stage 4 | Configure.Client runs, for its mockup pages only (2026-12-19). The Flask mock pages render with no app. The others were not tried |
| The résumé and experience profile call 2023 to 2025 work "the Atlas marketplace". Align with "Configure marketplace"? | Stage 6 | Neither file has been changed |
