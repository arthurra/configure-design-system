## Accessibility

- Give the error summary `tabindex="-1"`. After the user submits the form, the app moves the focus to the summary, so a screen reader reads the errors.
- Give the error summary `role="group"` and an `aria-labelledby` that refers to its title.
- Make each error a link to its field.
