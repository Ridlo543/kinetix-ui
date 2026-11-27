# Context Menu

Right-click and `Shift+F10` action menu anchored at pointer coordinates with checkbox/radio items and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/context-menu/
```

## Use it

```html
<script src="context-menu.js"></script>
<kinetix-context-menu label="Canvas Actions">
  <div slot="trigger">Right-click here</div>
  <option value="inspect" shortcut="⌘I">Inspect Node</option>
  <option type="checkbox" value="grid" checked keep-open>Show Grid</option>
  <hr>
  <option value="delete" variant="destructive">Delete Node</option>
</kinetix-context-menu>
```

| attribute | what it sets | default |
|---|---|---|
| `open` | opens or closes the menu | off |
| `disabled` | disables context menu opening | off |
| `label` | accessible menu label | `Context menu` |

- **Properties:** `el.open`, `el.disabled`.
- **Events:** `kinetix:select` (`detail: { value, label, checked, group }`), `kinetix:open`, `kinetix:close`.
- **Styling:** `--kx-context-width`, `::part(trigger)`, `::part(content)`, `::part(item)`.
