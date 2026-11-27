# Checkbox

A `20×20px` form-associated checkbox with spring pop, `hudLock`, and `pulseRing`. Unticking emits a contracting `pulseRing`.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/checkbox/
```

## Use it

```html
<script src="checkbox.js"></script>
<kinetix-checkbox name="remember">Remember me</kinetix-checkbox>
```

```js
el.addEventListener('change', () => console.log(el.checked));
el.checked = true;    // from code: no effects
```

| attribute | what it sets | default |
|---|---|---|
| `checked` | ticked at the start | off |
| `name`, `value` | sent with its form when ticked | value `on` |
| `disabled` | can't be changed | off |

- **The text inside is the label,** and clicking it ticks the box. Underneath is a real checkbox.
- **Parts:** `::part(label)` and `::part(box)`.

## Limits

- No indeterminate state.
