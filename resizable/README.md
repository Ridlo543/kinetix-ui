# Resizable

Split panel group with 1:1 drag handles, keyboard resize, double-click spring reset, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/resizable/
```

## Use it

```html
<script src="resizable.js"></script>
<kinetix-resizable orientation="horizontal" label="Workspace split">
  <div data-panel data-size="40" data-min="20" data-max="80">Left</div>
  <div data-panel data-size="60" data-min="20" data-max="80">Right</div>
</kinetix-resizable>
```

| attribute | what it sets | default |
|---|---|---|
| `orientation` | `horizontal` or `vertical` | `horizontal` |
| `handle` | set `"false"` to hide the center grip pill | shown |
| `disabled` | disables drag and keyboard resize | off |
| `label` | accessible group label | `Resizable panels` |

- **Properties & methods:** `el.orientation`, `el.disabled`, `el.sizes`, `el.resetSizes()`.
- **Events:** `input`, `change`, `kinetix:resize` (`detail: { sizes }`).
- **Styling:** `--kx-resizable-height`, `::part(group)`, `::part(panel)`, `::part(handle)`.
