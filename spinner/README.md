# Spinner

Clock-synced telemetry loading indicator (`ring`, `orbit`, `bars`) with completion morph to checkmark.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/spinner/
```

## Use it

```html
<script src="spinner.js"></script>
<kinetix-spinner size="md" variant="ring" label="Syncing"></kinetix-spinner>
```

| attribute | what it sets | default |
|---|---|---|
| `size` | `sm` (`16px`), `md` (`24px`), `lg` (`36px`), or px number | `md` |
| `variant` | `ring`, `orbit`, or `bars` | `ring` |
| `paused` | pauses rotation | off |
| `done` | morphs spinner into checkmark | off |
| `label` | accessible status label | `Loading` |

- **Properties & methods:** `el.size`, `el.variant`, `el.paused`, `el.done`, `el.complete()`, `el.reset()`.
- **Events:** `kinetix:done` (`detail: { label }`).
- **Styling:** `--kx-spin-size`, `::part(spinner)`.
