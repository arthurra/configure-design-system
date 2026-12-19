---
title: Overview
summary: The Configure design system is the set of tokens, components and layouts behind the Configure marketplace and its seller tools. Ryan Arthur designed it and wrote it in Sass.
---

## What it is

The system gives every Configure app the same building blocks. Design tokens hold the colors, type, spacing, shadows and motion. The components, form elements and page layouts are all built from those tokens, so a screen in one app looks and behaves like a screen in another.

It was built over five years, as the products grew.

## What's in it

| Part | What it covers |
|---|---|
| [Foundations](foundations/color) | {{tokens}} design tokens for color, type, space, elevation and motion. |
| [Components](components/button) and [forms](forms/form-group) | {{components}} components and {{forms}} form elements, from buttons and cards to the comparison table and the chat. |
| [Layouts](layouts/navbar) | The page shells: the navbar, the static and golden layouts, and the filter layout used for search. |
| [Utilities](utilities/flex) | Single-purpose classes for spacing, alignment and text. |

Each page shows one part of the system running live, with the markup to copy and the tokens it uses. There are {{examples}} examples in total.

## How it works

The source is Sass, and it compiles to one CSS file. A component is semantic HTML with class names in the BEM style: `card` for the block, `card__body` for a part of it, and `card--selected` for a variation.

Any app that loads the compiled CSS can use the components. The marketplace ran on Blazor and the seller portal later moved to Flask, and both used the same stylesheet.

Components don't hard-code a color or a space. They take their values from the tokens, so changing a token changes every component that uses it.

## Where it was used

- **The Configure marketplace.** Storefronts, search and the activity feed.
- **The seller tools.** The seller portal, first in Blazor and then in Flask.
- **The Clipboards approvals concept.** A browser prototype from 2022.

## Where to start

- [Color](foundations/color) and [All tokens](foundations/tokens) cover the foundation.
- [Button](components/button) is a good first component. It shows how intent, size and state work across the system.
- [How it is built](overview/how-it-is-built) explains how the source is organized.
