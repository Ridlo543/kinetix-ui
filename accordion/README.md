# Accordion

Collapsible sections with interruptible spring height, WAI-ARIA keyboard navigation, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/accordion/
```

## Use it

```html
<script src="accordion.js"></script>
<kinetix-accordion type="single">
  <details open>
    <summary>Is it accessible?</summary>
    <p>Follows WAI-ARIA accordion semantics with hidden closed panels.</p>
  </details>
  <details>
    <summary>Zero dependencies?</summary>
    <p>Single self-contained Web Component file.</p>
  </details>
</kinetix-accordion>
```

| attribute | what it sets | default |
|---|---|---|
| `type` | `single` or `multiple` open sections | `single` |
| `collapsible` | set `"false"` to keep one section open in `single` mode | `true` |

- **Properties & methods:** `el.value`, `el.open(index)`, `el.close(index)`, `el.toggle(index)`.
- **Events:** `kinetix:change` (`detail: { index, open, value }`).
- **Styling:** `::part(accordion)`, `::part(item)`, `::part(trigger)`, `::part(panel)`.
