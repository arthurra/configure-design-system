---
title: Overview
summary: Configure's design system is one set of tokens, components and layouts, written in Sass and shared by every app in the suite. This site is where all of it is on display.
---

## What it is

I built this system in code while I designed Configure, a marketplace and the tools its sellers use. It started the week I replaced Bootstrap in the first prototype and grew, over five years, into the foundation for every screen we shipped.

The system is CSS. A component is a class name on plain HTML, so it works the same way in any app that loads the stylesheet. That's how one system came to run apps on two different stacks, Blazor and Flask, and kept them looking like one product.

## How it's organized

The system has four layers, and each one builds on the layer before it.

| Layer | What's in it |
|---|---|
| [Foundations](foundations/color) | The {{tokens}} design tokens for color, type, space, elevation and motion. Every other part of the system takes its values from these. |
| [Components](components/button) and [forms](forms/form-group) | {{components}} components and {{forms}} form elements, from buttons and cards to the comparison table and the chat. |
| [Layouts](layouts/navbar) | The page shells that the apps are built in: the navbar, the static and golden layouts, and the filter layout for search. |
| [Utilities](utilities/flex) | Small classes that do one job, for spacing, alignment and text. |

Each page on this site shows one part of the system with live examples, the markup to copy, and the tokens it uses. There are {{examples}} examples in all, and every one runs live from the system's own stylesheet.

## What it made possible

Because everything takes its values from the tokens, a change in one place reaches every component that depends on it. Adjusting a color or a step of the spacing scale is one edit, and the whole suite stays consistent.

It also changed how we worked. I designed in the browser, with the real components, alongside three engineers. A new screen was mostly a matter of putting existing parts together, so we could ship it without a handoff from a design file.

## The apps it supported

- **The Configure marketplace.** Storefronts, search and the activity feed, all built from the same components.
- **The seller tools.** The seller portal began in Blazor and moved to Flask in 2024, and kept the same look through the change.
- **The Clipboards approvals concept.** A browser prototype from 2022, built on the system for a founder pitch.

## Where to start

- [Color](foundations/color) and [All tokens](foundations/tokens) show the foundation that everything else rests on.
- [Button](components/button) is a good first component. It shows how intent, size and state work across the system.
- [How it is built](overview/how-it-is-built) explains the structure of the source and the rules that keep it consistent.
