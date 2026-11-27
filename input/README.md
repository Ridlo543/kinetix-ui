# Input

A `40px` form-associated text field with spring focus feedback and perimeter `hudLock`.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/input/
```

## Use it

```html
<script src="input.js"></script>
<kinetix-input label="Email" type="email" placeholder="you@example.com" name="email"></kinetix-input>
```

```js
el.addEventListener('input', () => console.log(el.value));
el.value = 'hello';
```

| attribute | what it sets | default |
|---|---|---|
| `label` | what a screen reader calls it | Text |
| `placeholder`, `value` | like an input's | empty |
| `type` | text, email, search, url, tel or password | text |
| `autocomplete` | like an input's | off |
| `size` | `sm` (`34px`), `md` (`40px`), or `lg` (`46px`) | `md` |
| `spellcheck` | `true` or `false` (defaults `false` for email/url/search/password) | auto |
| `name` | sent with its form | none |
| `disabled` | can't be typed in | off |

- **Size:** 230 pixels wide; set `--kx-input-width`, `--kx-h`, `--kx-h-sm`, or `--kx-h-lg` to change it. `::part(input)` reaches the input.

## Limits

- **No validation styles.** `required`, `pattern` and the like are not passed through, and there is no invalid look.
- One line only; there is no textarea.
