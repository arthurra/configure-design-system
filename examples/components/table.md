## Modifiers

| Class | Effect |
|---|---|
| `table--condensed` | Makes the text and the padding of the cells smaller. The text of each `td` is bold. |
| `table--highlight-info` | Gives the table an info border and ring. |
| `table--kvp` | Makes each `th` half of the width of the table, for a table of names and values. |

## Accessibility

- Give each `td` an `aria-label` that has the name of its column. On a small screen the cell shows the label.
- A row that has `tabindex="0"` shows a focus ring.
