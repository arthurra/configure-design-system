## Modifiers

| Class | Effect |
|---|---|
| `skeleton--text` | Has the height of the font size. |
| `skeleton--quarter`, `skeleton--half`, `skeleton--three-quarters` | Sets the width: 25%, 50% or 75%. |
| `skeleton--image` | Has a height of 10rem. |
| `skeleton--avatar` | Makes a circle that has the size of the default avatar, 4.5rem. Add a size class for a different size. |
| `skeleton--xs` to `skeleton--xxl` | Makes a square in an avatar size, from 2rem to 12rem. With `skeleton--avatar` it is a circle. |
| `skeleton--fill` | Fills its container, to a maximum of 25rem. |
| `skeleton--inline` | Holds the place of a short value in a sentence. |

## Accessibility

- Set `aria-busy="true"` on the container while the content loads.
- Give each skeleton `aria-hidden="true"`.
- Add a message with the class `u-sr-only` that tells the user what loads.
