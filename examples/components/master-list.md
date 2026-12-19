## Accessibility

- Give the list a label with `aria-label`. If the list is a listbox, give it `role="listbox"` and `aria-labelledby`.
- Set `aria-current="true"` on the open row. The row gets the selected style.
- In a listbox, give each row `role="option"` and set `aria-selected="true"` on the selected row.
- In a listbox, set `tabindex="0"` on the selected row and `tabindex="-1"` on the other rows. Your code moves the selection with the arrow keys.
- If the rows are links to pages, set `aria-current="page"` on the open row.
