## Modifiers

| Class | Effect |
|---|---|
| `tag--primary`, `tag--secondary`, `tag--success`, `tag--warning`, `tag--danger`, `tag--info` | Applies the intent. `tag--error` is a second name for `tag--danger`. |
| `tag--purple` | Applies the purple color. |
| `tag--dark` | Makes a dark gray tag with white text. |
| `tag--light` | Gives the tag a white background. |
| `tag--sm` | Sets the line height to 1, so the tag is 4px lower than the default tag. |
| `tag--truncate` | Keeps the text on one line and cuts it with an ellipsis. The full text shows when the pointer is on the tag. |
| `tag--button` | Gives a tag that is a button the primary border and background when the pointer or the focus is on it. |
| `tag--segmented` | Makes a tag of two or more segments with no gap. Each segment is a `tag__segment`. |
| `tag__segment--primary` to `tag__segment--info` | Gives one segment the color of the intent. |

## Accessibility

- Give the close button, `tag__close`, an `aria-label` that names the thing it removes.
- The attribute `data-status` gives a tag the color of an order status. The text of the tag must also give the status.
