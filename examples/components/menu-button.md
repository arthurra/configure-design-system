## Modifiers

| Class | Effect |
|---|---|
| `menu-button__menu--right` | Aligns the menu with the left edge of the button, so the menu opens to the right. |
| `menu-button__menu--center` | Centers the menu on the button. |
| `menu-button__menu--top` | Opens the menu above the button and aligns it with the left edge of the button. |
| `menu-button__menu-item--success`, `menu-button__menu-item--danger` | Gives the item the color of the intent. |
| `menu-button--form-group` | Opens the menu while the focus is in the field. The pointer does not open it. |

## Accessibility

- If the button has only an icon, give it an `aria-label`.
- The menu opens when the focus is on the button or in the menu, so the keyboard can get to each item.
- Use `disabled` on an item that is not available.
