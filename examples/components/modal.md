## Modifiers

| Class | Effect |
|---|---|
| `modal-container--fixed-right` | Puts the dialog at the right edge of the screen, at the full height. The overlay has no fill. |
| `modal-container--closing` | Plays the close animation: the overlay and the dialog fade out. |
| `modal__body--scrollable` | Gives the body a height of 60vh and makes it scroll. |
| `modal__footer--stretch` | Makes the buttons of the footer share the full width. |

## Accessibility

- Give the dialog `role="dialog"`, `aria-modal="true"`, and an `aria-labelledby` that refers to its title.
- Give the close button an `aria-label`.
- Set `aria-hidden="true"` on the container to hide the dialog.
