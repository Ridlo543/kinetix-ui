# Dropdown Menu

Action menu with checkbox/radio items, shortcuts, destructive variant, keyboard navigation, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/dropdown-menu/
```

## Use it

```html
<script src="dropdown-menu.js"></script>
<kinetix-dropdown-menu label="Node Actions">
  <option value="inspect" shortcut="⌘I">Inspect Node</option>
  <option type="checkbox" value="logs" checked keep-open>Stream Logs</option>
  <hr>
  <option value="delete" variant="destructive">Delete Node</option>
</kinetix-dropdown-menu>
```

| attribute | what it sets | default |
|---|---|---|
| `open` | opens or closes the menu | off |
| `disabled` | disables trigger button | off |
| `label` | trigger label when no `slot="trigger"` is provided | `Actions` |
| `align` | `start`, `center`, or `end` | `start` |

- **Properties:** `el.open`, `el.disabled`, `el.align`.
- **Events:** `change`, `kinetix:select` (`detail: { value, label, checked, group }`), `kinetix:open`, `kinetix:close`.
- **Styling:** `::part(trigger)`, `::part(content)`, `::part(item)`.
