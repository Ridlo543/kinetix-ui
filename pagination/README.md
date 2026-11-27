# Pagination

Accessible page navigation with sliding spring indicator, smart ellipsis, container-query compact mode, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/pagination/
```

## Use it

```html
<script src="pagination.js"></script>
<kinetix-pagination total="10" page="3" label="Results pagination"></kinetix-pagination>
```

| attribute | what it sets | default |
|---|---|---|
| `total` | total page count | `10` |
| `page` | active 1-based page number | `1` |
| `siblings` | sibling pages shown around active page | `1` |
| `compact` | forces compact `Page X / Y` layout | auto below `440px` |
| `disabled` | disables page buttons | off |
| `label` | accessible `<nav>` label | `Pagination` |

- **Properties & methods:** `el.total`, `el.page`, `el.siblings`, `el.disabled`, `el.go(page)`.
- **Events:** `change`, `kinetix:change` (`detail: { page, total }`).
- **Styling:** `::part(nav)`, `::part(prev)`, `::part(page)`, `::part(next)`.
