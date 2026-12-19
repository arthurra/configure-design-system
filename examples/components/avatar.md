## Modifiers

| Class | Effect |
|---|---|
| `avatar--xs`, `avatar--sm`, `avatar--md`, `avatar--lg`, `avatar--xl`, `avatar--xxl` | Sets the size: 2rem, 3rem, 5rem, 6rem, 9rem or 12rem. |
| `avatar--square` | Gives the avatar a border and square corners with a small radius. The image is contained, not cropped. |
| `avatar--rect` | Makes the avatar two times as wide as it is tall, for a company logo. |
| `avatar--button` | Makes an empty slot with a dashed border, for a button that adds a person or a logo. |
| `avatar--editable` | Shows a label at the bottom of the avatar when the pointer or the focus is on it. The default label is "Edit". |
| `avatar--has-close` | Makes room for a small close button at the top corner of the avatar. |
| `avatar--flag` | Centers an icon or a short text in the avatar, on a white background. |

## Accessibility

- Give the image an `alt` text that names the person, the company or the product.
- If the name is in text adjacent to the avatar, give the image an empty `alt` and `role="presentation"`.
- Add `data-fallback-icon` to the image, with the value `user` or `image`. If the image does not load, the avatar shows that icon.
- Give an avatar button that has only an icon an `aria-label` that names the action. An editable avatar gets its name from the `alt` of its image.
