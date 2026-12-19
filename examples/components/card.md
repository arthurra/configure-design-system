## Modifiers

| Class | Effect |
|---|---|
| `card--interactive` | Adds the pointer cursor, a glow and a small lift when the pointer is on the card, and a focus ring. |
| `card--selected` | Adds a primary ring and a check icon at the top corner. `aria-selected="true"` has the same effect. |
| `card--success`, `card--danger`, `card--info` | Gives the card the light background of the intent. With `card--border`, the border has the color of the intent. |
| `card--placeholder` | Makes an empty card with a dashed border and its content at the center. |
| `card--inactive` | Gives the card a gray background, no shadow and a lighter title. |
| `card--plain` | Removes the border and the shadow. |
| `card--border` | Adds the standard border. |
| `card--no-shadow` | Removes the shadow. |
| `card--glass` | Makes a translucent card with a white title, for the dark background of the apps. |
| `card--stretch` | Lets the content of the card show outside the card. |
| `card__header--profile` | Makes a tall header that has a cover image, with the avatars across its bottom edge. In this header, `avatar--secondary` gives an avatar a border and a small shadow. |
| `card__footer--between` | Puts the first and the last item of the footer at opposite ends. |

## Accessibility

- Give a card that the user can select `tabindex="0"`, so the keyboard can get to it.
- Set `aria-selected="true"` on the selected card.
