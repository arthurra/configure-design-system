---
decisions: 1, 2, 3, 10, 11
---

## Accessibility

- Small text must have a contrast of 4.5:1 or more with its background. Icons and large text must have 3:1 or more.
- `--color-text-025` has 3.96:1 on white. Use it for icons and large text only. For muted small text, use `--color-text-050` (5.25:1).
- A white label needs a fill of 4.5:1 or more with white. These steps are the lightest of each intent that pass: `primary-500` (4.68:1), `secondary-400` (7.24:1), `success-400` (5.08:1), `danger-400` (4.82:1) and `info-400` (5.24:1).
- `primary-400` has 3.09:1 with white, so a white label on it fails. The primary call to action uses `primary-500`.
- `warning-400` has 3.26:1 with white. Text of the warning intent uses `warning-700` (7.00:1).
- Do not use color alone to show a state. A form group with a state has a border color and an icon.
