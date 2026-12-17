---
decisions: 1, 2, 3
---

## When to use

- Use a button for an action that changes data or starts a task.
- Use the primary intent for the main action in a group of buttons.
- Use the CTA modifier for the most important action on a screen.
- Use the outline modifier for a second action that is adjacent to a filled button.
- Use a button group when the user must select one option from a small set.

## When not to use

- Do not use a button to go to a different page. Use a link.
- Do not put more than one CTA on a screen.
- Do not use color as the only sign of an intent. Write a label that names the action.

## Modifiers

| Class | Effect |
|---|---|
| `button--primary` | Shows the main action in a group of buttons. |
| `button--secondary` | Shows an action that supports the main action. |
| `button--success` | Shows an action that approves or completes something. |
| `button--info` | Shows an action that opens more information. |
| `button--danger` | Shows an action that deletes data. |
| `button--cta` | Makes a primary or secondary button the call to action of the screen. |
| `button--outline` | Gives the button a white fill and keeps the border of the intent. |
| `button--sm` | Makes the button small. |
| `button--block` | Makes the button as wide as its container. |
| `button--icon` | Makes a button that contains only an icon. |
| `button--link` | Makes the button look like a link. |

## Accessibility

- If a button has only an icon, add an `aria-label` that names the action.
- For a toggle button, set `aria-pressed` to `true` or `false`.
- For a button group, add `role="group"` and an `aria-label` to the container.
- If a button is disabled, add `data-disabled-message`. The message tells the user the cause.
- Do not remove the focus outline. Keyboard users cannot find the button without it.
