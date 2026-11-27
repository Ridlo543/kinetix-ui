# Drawer

Slide-over drawer (`right` or `bottom`) with spring slide, 1:1 swipe-to-dismiss velocity handoff, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/drawer/
```

## Use it

```html
<script src="drawer.js"></script>
<kinetix-drawer title="Deployment Inspector" side="right">
  <p>Drag the header bar to dismiss.</p>
</kinetix-drawer>
```

| attribute | what it sets | default |
|---|---|---|
| `open` | opens or closes the drawer | off |
| `side` | `right` or `bottom` | `right` |
| `title` | drawer header title | `Inspector` |

- **Properties & methods:** `el.open`, `el.side`, `el.show()`, `el.close()`, `el.toggle()`.
- **Events:** `kinetix:open`, `kinetix:close`.
- **Styling:** `::part(backdrop)`, `::part(panel)`, `::part(header)`, `::part(close)`, `::part(body)`.
