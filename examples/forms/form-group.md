## Modifiers

| Class | Effect |
|---|---|
| `form-group--select`, `form-group--textarea`, `form-group--checkbox`, `form-group--radio`, `form-group--toggle`, `form-group--file`, `form-group--number`, `form-group--keyvalue`, `form-group--big-money` | Sets the layout for the type of the field. Each type has a page. |
| `form-group--sm`, `form-group--lg` | Sets the length of the field to 5ch or 40ch, plus the room for an icon at each end. On a small screen the field has the full width. |
| `form-group--inline` | Puts the label to the left of the field. `--label-length` sets the width of the label. On a small screen the label is above the field. |
| `form-group--has-icon-start`, `form-group--has-icon-end` | Makes room in the field for an icon or a button at that end. |
| `form-group__icon--start`, `form-group__icon--end`, `form-group__button--start`, `form-group__button--end` | Puts the icon or the button at that end of the field. |
| `form-group--success`, `form-group--warning`, `form-group--danger`, `form-group--info` | Gives the field the border color of the intent, and gives the description the color and the icon of the intent. `form-group--error` is a second name for `form-group--danger`. |
| `form-group__description--success`, `--warning`, `--info`, `--danger`, `--error` | Gives one description the color and the icon of the intent. |
| `form-group__error-message--tooltip` | Shows the error message above the group, at its center, as a tooltip. The message shows only when the group has the class `invalid`. |
| `form-group--is-disabled` | Makes the label, the description and the field lighter, and adds a ban icon to the label. The group shows its `data-disabled-message` when the pointer is on it. The class does not disable the field: set `disabled` on the field also. |
| `form-group--readonly` | Adds a lock icon to the label. Removes the fill and the border of the field and adds a dashed line below it. Set `readonly` on the field also. |
| `form-group--tiles` | On a `form-group--radio` or `form-group--checkbox` group, shows the choices as a grid of tiles. |
| `form-group__input--plain` | Removes the fill and the border of the field. The border shows when the pointer or the focus is on the field. |

## Accessibility

- Give each field a `label` with a `for` that refers to the `id` of the field.
- Set `aria-invalid="true"` on a field that has an error.
- If a button in the field has only an icon, give the button an `aria-label`.
- If the group is disabled, add `data-disabled-message` to the group. The message tells the user the cause.
