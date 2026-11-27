# Menubar

Desktop-grade horizontal menu bar with hover-switch, checkbox/radio items, keyboard navigation, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/menubar/
```

## Use it

```html
<script src="menubar.js"></script>
<kinetix-menubar label="Workspace menu">
  <menu label="File">
    <option value="new" shortcut="⌘N">New Tab</option>
    <option value="open" shortcut="⌘O">Open</option>
  </menu>
  <menu label="View">
    <option type="checkbox" value="grid" checked keep-open>Show Grid</option>
  </menu>
</kinetix-menubar>
```

| attribute | what it sets | default |
|---|---|---|
| `disabled` | disables all menu triggers | off |
| `label` | accessible menubar label | `Menu bar` |

- **Properties:** `el.disabled`, `el.openIndex`.
- **Events:** `kinetix:select` (`detail: { menu, value, label, checked, group }`).
- **Styling:** `::part(bar)`, `::part(content)`.
