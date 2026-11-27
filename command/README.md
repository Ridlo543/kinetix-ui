# Command

Searchable command palette (inline or modal `dialog` mode) with instant filtering, keyboard navigation, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/command/
```

## Use it

```html
<script src="command.js"></script>
<kinetix-command placeholder="Type a command or search…">
  <optgroup label="Operations">
    <option value="deploy" shortcut="⌘D" keywords="release ship">Deploy Release</option>
  </optgroup>
</kinetix-command>
```

| attribute | what it sets | default |
|---|---|---|
| `dialog` | renders as a modal CommandDialog overlay | off |
| `open` | opens or closes modal mode | off |
| `placeholder` | search input placeholder | `Type a command or search…` |
| `empty` | empty filter message | `No results found.` |
| `title` | accessible palette label | `Command Palette` |

- **Properties & methods:** `el.open`, `el.dialog`, `el.value`, `el.show()`, `el.close()`, `el.toggle()`.
- **Events:** `kinetix:select` (`detail: { value, label }`), `kinetix:open`, `kinetix:close`.
- **Styling:** `--kx-command-width`, `::part(backdrop)`, `::part(command)`, `::part(input-wrapper)`, `::part(input)`, `::part(list)`, `::part(empty)`, `::part(item)`.
