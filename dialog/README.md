# Dialog

Modal and alert dialog (`alert` mode) with spring scale-in, focus trap, Escape handling, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/dialog/
```

## Use it

```html
<script src="dialog.js"></script>
<kinetix-dialog title="Deploy Release" description="Confirm rollout to EU-West.">
  <p>Active connections will drain before switching traffic.</p>
  <div slot="footer">
    <kinetix-button variant="secondary" data-dialog-close>Cancel</kinetix-button>
    <kinetix-button>Deploy</kinetix-button>
  </div>
</kinetix-dialog>
```

| attribute | what it sets | default |
|---|---|---|
| `open` | opens or closes the dialog | off |
| `title` | dialog heading text | `Dialog` |
| `description` | optional subtitle text | `""` |
| `alert` | enables `role="alertdialog"` and locks backdrop dismissal | off |
| `no-close` | hides the top-right close button | off |

- **Properties & methods:** `el.open`, `el.alert`, `el.show()`, `el.close()`, `el.toggle()`.
- **Events:** `kinetix:open`, `kinetix:close`.
- **Styling:** `::part(backdrop)`, `::part(panel)`, `::part(header)`, `::part(title)`, `::part(description)`, `::part(close)`, `::part(body)`, `::part(footer)`.
