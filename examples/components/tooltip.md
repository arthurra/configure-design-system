## Modifiers

| Class | Effect |
|---|---|
| `tooltip--bottom` | Shows the tooltip below the element. |
| `tooltip--start`, `tooltip--end` | Aligns the tooltip with the start or the end of the element, so the edge of the screen does not cut it. |
| `tooltip--success` | Gives the tooltip the success background. The arrow stays gray. |
| `tooltip--alert` | Shows the tooltip for 2 seconds when the element gets the focus, for example after a click. The tooltip does not show when the pointer is on the element. |

## Accessibility

- The text of the tooltip is the `aria-label` of the element, so a screen reader reads the same text.
- Give an element that is not a control `tabindex="0"`, so the keyboard can show its tooltip.
