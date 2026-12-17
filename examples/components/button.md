---
decisions: 1, 2, 3, 10
---

## Conventions in the apps

| Convention | Evidence |
|---|---|
| An icon button has a label. | 676 of the 683 icon buttons had an `aria-label` or a `title`. |
| The default button cancels, closes or searches. | The most common labels were Cancel (90) and Search (33). |
| The primary intent sends or saves. | The most common labels were Send (15) and Save (14). |
| The success intent completes a sale or a publication. | The labels were Subscribe (9), Award (8), Checkout (6) and Accept (5). |
| The danger intent declines, removes or archives. | The labels were Decline Quote (4) and Cancel Request (3). Others were reject, delete and archive. |
| A link can look like a button. | 76 buttons were `<a>` elements. Their common labels were Cancel, Login and Create an Account. |
| A screen shows one CTA. | The CTA modifier occurred 5 times, in 4 components of one app. Each screen showed one. |

## Where the apps did not agree

No rule is set for these cases. A rule for each one needs a design decision.

- The primary intent and the success intent had the same labels. "Save" was primary 14 times and success 5 times. "Add" was primary 9 times and success 7 times.
- 30 of the 125 views that had a primary button had more than one.
- 5 of the 65 disabled buttons gave a cause with `data-disabled-message`. All 5 were in the relaunched marketplace.
- The CTA modifier was on the success intent 4 times and on the secondary intent 1 time. It was not on the primary intent or the danger intent.
- The info intent occurred 5 times and the warning intent 3 times.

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

- If a button has only an icon, add an `aria-label` that names the action. The apps did this for 99% of icon buttons.
- If a button is disabled, add `data-disabled-message`. The message tells the user the cause.
- For a toggle button, set `aria-pressed` to `true` or `false`. This attribute is new in the merged system. The apps did not use it.
- For a button group, add `role="group"` and an `aria-label` to the container.
- Do not remove the focus outline. Keyboard users cannot find the button without it.

## Changes in the merge

- `button--rounded` was removed. Atlas used it 42 times. All buttons are pills now.
- `button--white` became `button--outline`. Atlas used it 30 times.
- `aria-pressed` shows the pressed state. The apps used the class `button--active` 9 times, and that class continues to work.
- Decision 1 changed the colors of the primary and secondary CTAs to reach the contrast minimum. Decision 10 replaced its dark fills with mid-tone fills and gave the success and danger intents a CTA.
- Decision 2 changed the text color of the secondary button.
- Decision 3 changed the color of the button counter.
