# Textarea

Form-associated multi-line text field with autoresize, character counter, invalid state, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/textarea/
```

## Use it

```html
<script src="textarea.js"></script>
<kinetix-textarea name="notes" label="Release notes" placeholder="Describe deployment changes…" autoresize maxlength="160"></kinetix-textarea>
```

| attribute | what it sets | default |
|---|---|---|
| `value` | text value | `""` |
| `placeholder` | placeholder text | `""` |
| `rows` | initial row count | `3` |
| `maxlength` | enables character counter and max length | none |
| `autoresize` | grows height automatically up to `260px` | off |
| `invalid` | applies error border styling | off |
| `readonly` | makes field read-only | off |
| `disabled` | disables field | off |
| `label` | accessible textarea label | `Message` |

- **Properties:** `el.value`, `el.disabled`, `el.readOnly`, `el.invalid`, `el.autoresize`.
- **Events:** `input`, `change`.
- **Styling:** `--kx-textarea-width`, `::part(textarea)`, `::part(counter)`.
