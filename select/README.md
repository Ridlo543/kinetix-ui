# Select

Form-associated dropdown with spring menu, `<optgroup>`, keyboard navigation, type-ahead, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/select/
```

## Use it

```html
<script src="select.js"></script>
<kinetix-select name="region" label="Region" placeholder="Select region…">
  <optgroup label="Primary">
    <option value="us">US-East</option>
    <option value="eu" selected>EU-West</option>
  </optgroup>
</kinetix-select>
```

| attribute | what it sets | default |
|---|---|---|
| `value` | selected option value | first `selected` option |
| `open` | opens or closes the listbox | off |
| `disabled` | disables trigger button | off |
| `placeholder` | text shown when no option is selected | `Select…` |
| `size` | `sm` (`34px`), `md` (`40px`), or `lg` (`46px`) | `md` |
| `label` | accessible combobox label | `Select` |

- **Properties:** `el.value`, `el.open`, `el.disabled`.
- **Events:** `input`, `change`.
- **Styling:** `--kx-select-width`, `::part(trigger)`, `::part(value)`, `::part(content)`, `::part(item)`.
