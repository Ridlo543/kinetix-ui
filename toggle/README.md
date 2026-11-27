# Toggle

A compact `44×24px` form-associated switch with spring slide, subtle stretch, pulse ring, and HUD lock.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/toggle/
```

## Use it

```html
<script src="toggle.js"></script>
<kinetix-toggle label="Notifications"></kinetix-toggle>
<kinetix-toggle label="Dark mode" checked name="dark"></kinetix-toggle>
```

```js
el.addEventListener('change', () => console.log(el.checked));
el.checked = true;    // from code: jumps to the end, no animation
el.flip();            // from code, with the animation
```

| attribute | what it sets | default |
|---|---|---|
| `label` | what a screen reader calls it | Toggle |
| `checked` | on | off |
| `name`, `value` | sent with its form when on, like a checkbox | value `on` |
| `disabled` | can't be flipped | off |

- **It is a `role="switch"` button** inside a shadow root, so Space and Enter flip it and `aria-checked` follows.
- **Compact footprint.** The switch is `44×24px` with `4px` margin.
- **Only a person flipping it plays the effects.** Setting `checked` from code goes straight to the end.

## Limits

- **Reduced motion** skips to the end state immediately.
