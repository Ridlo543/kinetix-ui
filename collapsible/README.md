# Collapsible

Single disclosure container with interruptible spring height and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/collapsible/
```

## Use it

```html
<script src="collapsible.js"></script>
<kinetix-collapsible label="3 active worker nodes" open>
  <div>eu-west-01 // healthy</div>
</kinetix-collapsible>
```

| attribute | what it sets | default |
|---|---|---|
| `open` | expands or collapses content | off |
| `disabled` | disables toggle trigger | off |
| `label` | header label when no custom `slot="trigger"` is provided | `Details` |

- **Properties & methods:** `el.open`, `el.disabled`, `el.show()`, `el.close()`, `el.toggle()`.
- **Events:** `kinetix:change` (`detail: { open }`).
- **Styling:** `::part(root)`, `::part(header)`, `::part(label)`, `::part(trigger)`, `::part(content)`.
