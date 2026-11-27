# Popover

Floating panel with origin-aware spring entrance, focus management, Escape handling, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/popover/
```

## Use it

```html
<script src="popover.js"></script>
<kinetix-popover label="Configure" title="Dimensions" description="Set layer bounds.">
  <kinetix-button slot="trigger" variant="secondary">Open Popover</kinetix-button>
  <p>Popover body content.</p>
</kinetix-popover>
```

| attribute | what it sets | default |
|---|---|---|
| `open` | opens or closes the popover | off |
| `disabled` | disables trigger button | off |
| `label` | fallback trigger label | `Open` |
| `title` | optional panel heading | `""` |
| `description` | optional panel subtitle | `""` |
| `align` | `start`, `center`, or `end` | `center` |

- **Properties & methods:** `el.open`, `el.disabled`, `el.align`, `el.show()`, `el.close()`, `el.toggle()`.
- **Events:** `kinetix:open`, `kinetix:close`.
- **Styling:** `::part(trigger)`, `::part(content)`, `::part(header)`, `::part(title)`, `::part(description)`, `::part(body)`.
