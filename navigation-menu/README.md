# Navigation Menu

Site navigation bar with shared morphing spring viewport, hover intent, keyboard navigation, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/navigation-menu/
```

## Use it

```html
<script src="navigation-menu.js"></script>
<kinetix-navigation-menu label="Primary navigation">
  <div data-nav="Components" data-cols="2">
    <a href="#button" data-desc="Tactile spring press with HUD lock.">Button</a>
    <a href="#dialog" data-desc="Modal dialog with focus trap.">Dialog</a>
  </div>
  <a href="#docs">Docs</a>
</kinetix-navigation-menu>
```

| attribute | what it sets | default |
|---|---|---|
| `label` | accessible `<nav>` label | `Main navigation` |
| `open-delay` | hover open delay in ms | `110` |
| `close-delay` | hover close delay in ms | `180` |

- **Properties:** `el.openDelay`, `el.closeDelay`, `el.activeIndex`.
- **Events:** `kinetix:open`, `kinetix:close`, `kinetix:navigate` (`detail: { href, label }`).
- **Styling:** `::part(nav)`, `::part(list)`, `::part(viewport)`.
