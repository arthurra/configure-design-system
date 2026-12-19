## Modifiers

| Class | Effect |
|---|---|
| `loading-spinner-container--fullscreen` | Covers the screen and blurs the page. The spinner is at the center. |
| `loading-spinner-grid--fullscreen` | Adds a white layer at half opacity over the page, behind the spinner. |

## Accessibility

- Give the container `role="status"` and an `aria-label`, for example "Loading".
- Give `loading-spinner-grid` `aria-hidden="true"`.
