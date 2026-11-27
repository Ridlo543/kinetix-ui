# Combobox

Form-associated searchable select (single or multi-chip) with spring menu, `<optgroup>`, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/combobox/
```

## Use it

```html
<script src="combobox.js"></script>
<kinetix-combobox name="framework" label="Framework" placeholder="Select framework…" clearable>
  <optgroup label="Frontend">
    <option value="next" selected>Next.js</option>
    <option value="nuxt">Nuxt</option>
  </optgroup>
</kinetix-combobox>
```

| attribute | what it sets | default |
|---|---|---|
| `value` | selected value (comma-separated in `multiple` mode) | `""` |
| `multiple` | enables multi-select chips | off |
| `clearable` | shows clear button when non-empty | off |
| `open` | opens or closes the listbox | off |
| `disabled` | disables input and triggers | off |
| `placeholder` | input placeholder text | `Select…` |
| `empty` | empty filter message | `No results found.` |
| `label` | accessible combobox label | `Combobox` |

- **Properties:** `el.value`, `el.multiple`, `el.open`, `el.disabled`.
- **Events:** `input`, `change`, `kinetix:open`, `kinetix:close`.
- **Styling:** `--kx-combobox-width`, `::part(control)`, `::part(chips)`, `::part(input)`, `::part(trigger)`, `::part(content)`, `::part(empty)`, `::part(item)`, `::part(chip)`.
