# Terminal

Command and log block with hard-offset cel shadow, HUD lock, and copy glint.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/terminal/
```

## Use it

```html
<script src="terminal.js"></script>
<kinetix-terminal title="Deployment Log">
deploy --cluster eu-west
healthcheck: 18/18 passing
</kinetix-terminal>
```

| attribute | what it sets | default |
|---|---|---|
| `title` | header bar title | `Deployment Log` |
| `prompt` | line prefix symbol | `$` |

- **Properties & methods:** `el.prompt`, `el.append(text, level)`, `el.clear()`, `el.copy()`.
- **Events:** `kinetix:copy` (`detail: { text }`).
- **Styling:** `--kx-terminal-width`, `--kx-term-bg`, `--kx-term-bar`, `--kx-term-ink`, `--kx-term-dim`, `--kx-term-line`, `--kx-term-acc`, `--kx-term-btn`, `--kx-term-btn-line`, `::part(terminal)`, `::part(bar)`, `::part(copy)`, `::part(log)`.
