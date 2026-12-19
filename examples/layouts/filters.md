## Modifiers

| Class | Effect |
|---|---|
| `filter-layout--drawer` | At the medium breakpoint and below, makes the sidebar a drawer at the end of the screen. |
| `filter-layout--open` | With `filter-layout--drawer`, opens the drawer and shows the overlay. |
| `filter-group--lg` | Makes the list of the group taller before it scrolls. |

## Accessibility

- Give the sidebar an `aria-label`.
- Give the button that opens the drawer `aria-controls` with the `id` of the sidebar, and set `aria-expanded` to `true` or `false`.
- Give the close button and each remove button an `aria-label`. The label of a remove button names the filter.
- Give the list of active filters an `aria-label`.
