---
decisions: 1, 2, 3, 10
---

## Modifiers

| Class | Effect |
|---|---|
| `button--icon` | Makes a button that contains only an icon. |
| `button--primary` | Applies the primary intent. |
| `button--sm` | Makes the button small. |
| `button--danger` | Applies the danger intent. |
| `button--success` | Applies the success intent. |
| `button--link` | Makes the button look like a link. |
| `button--secondary` | Applies the secondary intent. |
| `button--block` | Makes the button as wide as its container. |
| `button--outline` | Gives the button a white fill and keeps the border of the intent. |
| `button--cta` | Makes the button the call to action of the screen. |
| `button--info` | Applies the info intent. |
| `button--icon-label-bottom` | Shows the label of an icon button below the button. |
| `button--warning` | Applies the warning intent. |
| `button--text` | Removes the fill and the border until the user points at the button. |

## Accessibility

- If a button has only an icon, add an `aria-label` that names the action.
- If a button is disabled, add `data-disabled-message`. The message tells the user the cause.
- For a toggle button, set `aria-pressed` to `true` or `false`.
- For a button group, add `role="group"` and an `aria-label` to the container.
- Do not remove the focus outline. Keyboard users cannot find the button without it.
