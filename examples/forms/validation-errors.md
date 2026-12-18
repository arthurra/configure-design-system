## Accessibility

- Give the error summary `tabindex="-1"` and move the focus to it after the user submits the form, so a screen reader reads the errors.
- Give the error summary `role="group"` and an `aria-labelledby` that refers to its title.
- Make each error a link to its field.
