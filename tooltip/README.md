# Tooltip

A `34×34px` help trigger whose hint springs out from `scale(0.92)` with a hard-offset shadow and `hudLock`.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/tooltip/
```

## Use it

```html
<script src="tooltip.js"></script>
<kinetix-tooltip text="We only use this to send your receipt." label="Why we ask"></kinetix-tooltip>
<kinetix-tooltip text="Keyboard shortcuts">i</kinetix-tooltip>
```

```js
el.show(); el.hide(); el.open;
```

| attribute | what it sets | default |
|---|---|---|
| `text` | the hint | Helpful hint! |
| `label` | what a screen reader calls the button | Help |

- **It opens on hover (with a mouse), on focus and on tap,** and Escape closes it. The hint is linked to the button with `aria-describedby`.
- **Whatever is inside the element replaces the "?"** on the button.
- **The hint is up to 220 pixels wide** and wraps. It opens above the button; the element keeps 44 pixels above it for that.

## Limits

- **Always above.** It does not flip when there is no room.
- **It can't point at something else.** The button is the trigger.
