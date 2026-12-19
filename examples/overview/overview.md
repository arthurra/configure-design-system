---
title: Overview
summary: This is the design system I built in code for Configure, a construction procurement startup. One set of tokens, components and layouts ran every app in the suite, and this site shows all of it.
---

## What it is

Configure is a construction procurement startup. I was the only designer, working with three engineers, and from 2020 to 2025 I wrote the production UI with the .NET team. This is the design system I built to do that work.

It started the week I replaced Bootstrap in the first prototype. Over five years it grew into an SCSS token foundation and the components behind the buyer, seller and marketplace products.

The system is CSS. A component is a class name on plain HTML, so it works the same way in any app that loads the stylesheet. That's how it ran apps on two stacks, Blazor and Flask, and kept them looking like one product.

## How it's organized

The system has four layers, and each one builds on the layer before it.

| Layer | What's in it |
|---|---|
| [Foundations](foundations/color) | The {{tokens}} design tokens for color, type, space, elevation and motion. Every other part of the system takes its values from these. |
| [Components](components/button) and [forms](forms/form-group) | {{components}} components and {{forms}} form elements, from buttons and cards to the comparison table and the assistant chat. |
| [Layouts](layouts/navbar) | The page shells that the apps are built in: the navbar, the static and golden layouts, and the filter layout for search. |
| [Utilities](utilities/flex) | Small classes that do one job, for spacing, alignment and text. |

Each page on this site shows one part of the system with live examples, the markup to copy, and the tokens it uses. There are {{examples}} examples in all, and every one runs live from the system's own stylesheet.

## How I worked with it

I designed in the browser with the real components and committed the front end with the engineers as I went. There was no handoff from design to what shipped, because the mockup and the product were made of the same parts.

Every value comes from a token. When I changed a color or a step of the spacing scale, I changed it once and every component that used it followed. That's what kept three products consistent with one designer.

Most new screens were existing parts put together. When a screen needed something new, I built it as a component so the next screen could use it too.

## The apps it supported

- **The Configure marketplace.** Storefronts, search and the activity feed, all built from the same components.
- **The seller tools.** The seller portal began in Blazor and moved to Flask in 2024, and kept the same look through the change.
- **The Clipboards approvals concept.** A browser prototype from 2022, built on the system for a founder pitch.

## Where to start

- [Color](foundations/color) and [All tokens](foundations/tokens) show the foundation that everything else rests on.
- [Button](components/button) is a good first component. It shows how intent, size and state work across the system.
- [How it is built](overview/how-it-is-built) explains the structure of the source and the rules that keep it consistent.
