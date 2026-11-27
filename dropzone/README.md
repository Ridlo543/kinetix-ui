# Dropzone

Form-associated drag-and-drop file picker with type/size validation, spring lift, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/dropzone/
```

## Use it

```html
<script src="dropzone.js"></script>
<kinetix-dropzone name="assets" accept=".png,.jpg,.svg" multiple max-files="4" max-size="2097152"></kinetix-dropzone>
```

| attribute | what it sets | default |
|---|---|---|
| `accept` | comma-separated extensions or MIME types | any |
| `multiple` | allows selecting multiple files | off |
| `max-size` | maximum file size in bytes | unlimited |
| `max-files` | maximum file count in `multiple` mode | unlimited |
| `disabled` | disables file selection and drop | off |
| `label` | primary dropzone prompt | `Drop files here or click to browse` |
| `hint` | secondary helper text | derived from `accept` |

- **Properties & methods:** `el.files`, `el.multiple`, `el.disabled`, `el.maxSize`, `el.maxFiles`, `el.addFiles(list)`, `el.removeFile(index)`, `el.clear()`.
- **Events:** `change`, `kinetix:change` (`detail: { files }`), `kinetix:error` (`detail: { errors }`).
- **Styling:** `--kx-dropzone-width`, `::part(root)`, `::part(zone)`, `::part(error)`, `::part(list)`, `::part(item)`.
