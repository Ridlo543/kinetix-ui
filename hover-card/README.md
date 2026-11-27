# Hover Card

Rich preview card on hover, focus, or touch tap with intent delays and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/hover-card/
```

## Use it

```html
<script src="hover-card.js"></script>
<kinetix-hover-card open-delay="200" close-delay="160">
  <a slot="trigger" href="#profile">@kinetix-ui</a>
  <div>Rich preview content</div>
</kinetix-hover-card>
```

| attribute | what it sets | default |
|---|---|---|
| `open` | opens or closes the preview card | off |
| `disabled` | disables trigger interaction | off |
| `label` | fallback trigger text | `@kinetix-ui` |
| `align` | `start`, `center`, or `end` | `center` |
| `open-delay` | hover open delay in ms | `200` |
| `close-delay` | hover close delay in ms | `160` |

- **Properties & methods:** `el.open`, `el.disabled`, `el.align`, `el.openDelay`, `el.closeDelay`, `el.show()`, `el.close()`.
- **Events:** `kinetix:open`, `kinetix:close`.
- **Styling:** `::part(trigger)`, `::part(content)`.
