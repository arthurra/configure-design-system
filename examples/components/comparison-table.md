## Modifiers

| Class | Effect |
|---|---|
| `comparison-table__cell--mismatch` | Gives the cell danger text on a light danger background, and a warning icon after the value. |

## Accessibility

- Make the first cell of each row a `th` with `scope="row"`.
- Give the dash in an empty cell `aria-hidden="true"`, and add text with the class `u-sr-only`, for example "Not quoted".
- Add text with the class `u-sr-only` to a cell that does not match. A screen reader does not read the warning icon.
