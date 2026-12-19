## Modifiers

| Class | Effect |
|---|---|
| `tab-link--active` | Marks the selected tab. The class `active` has the same effect. |
| `tab-container--noscroll` | Lets the content show outside the container on a wide screen. At the medium breakpoint and below, the row of tabs scrolls. |

## Accessibility

- Give the list of tabs `role="tablist"`, each `li` `role="presentation"` and each tab `role="tab"`.
- Set `aria-selected="true"` on the selected tab, and give it the class `tab-link--active` for the selected style.
- If the tabs are links to pages, use `aria-current="page"` on the current link and do not use the tab roles.
