# Sidebar

Collapsible app navigation shell with spring icon rail, mobile drawer fallback, keyboard navigation, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/sidebar/
```

## Use it

```html
<script src="sidebar.js"></script>
<kinetix-sidebar label="Workspace navigation" collapsible="icon" open>
  <div slot="header">Kinetix Cloud</div>
  <menu label="Platform">
    <option value="overview" icon="grid" selected>Overview</option>
    <option value="nodes" icon="server" badge="12">Cluster Nodes</option>
  </menu>
  <div slot="footer">v2.4</div>
  <div>Main workspace content</div>
</kinetix-sidebar>
```

| attribute | what it sets | default |
|---|---|---|
| `open` | expands or collapses the sidebar | off |
| `collapsible` | `icon`, `offcanvas`, or `none` | `offcanvas` |
| `side` | `left` or `right` | `left` |
| `variant` | `sidebar`, `floating`, or `inset` | `sidebar` |
| `value` | active navigation item value | first `selected` option |
| `mobile-breakpoint` | container width threshold in px for drawer mode | `560` |
| `label` | accessible navigation label | `Sidebar navigation` |

- **Properties & methods:** `el.open`, `el.collapsible`, `el.side`, `el.value`, `el.mobileBreakpoint`, `el.show()`, `el.close()`, `el.toggle()`.
- **Events:** `change`, `kinetix:select` (`detail: { value, label, group }`), `kinetix:toggle` (`detail: { open }`).
- **Styling:** `--kx-sidebar-height`, `::part(shell)`, `::part(backdrop)`, `::part(sidebar)`, `::part(header)`, `::part(content)`, `::part(footer)`, `::part(rail)`, `::part(inset)`, `::part(topbar)`, `::part(trigger)`, `::part(crumb)`, `::part(item)`.
