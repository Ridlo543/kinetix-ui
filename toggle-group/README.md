# Toggle Group

Form-associated single or multi-select segmented toggle buttons with keyboard navigation and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/toggle-group/
```

## Use it

```html
<script src="toggle-group.js"></script>
<kinetix-toggle-group type="multiple" name="format" label="Formatting">
  <option value="bold" selected aria-label="Bold">B</option>
  <option value="italic" aria-label="Italic">I</option>
  <option value="underline" aria-label="Underline">U</option>
</kinetix-toggle-group>
```

| attribute | what it sets | default |
|---|---|---|
| `type` | `single` or `multiple` | `single` |
| `value` | selected value (comma-separated in `multiple` mode) | `""` |
| `variant` | `default` or `outline` | `default` |
| `size` | `sm` for compact `34px` height | `40px` |
| `spacing` | gap in px between buttons (`0` merges borders) | `0` |
| `required` | prevents deselecting the last active item in `single` mode | off |
| `disabled` | disables all items | off |
| `label` | accessible group label | `Toggle group` |

- **Properties:** `el.type`, `el.value`, `el.disabled`, `el.required`.
- **Events:** `input`, `change`, `kinetix:change` (`detail: { value }`).
- **Styling:** `::part(group)`, `::part(item)`.
