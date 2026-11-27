# Button

A precision tactile button with hard-offset cel shadow, spring press, and HUD lock feedback. When the action succeeds, `el.done()` lands a check with a node glint.

The secondary variant is quieter: a subtle spring press and perimeter HUD lock.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/button/
```

`?embed=1` hides the heading.

## Use it

`button.js` is the whole component: one file, no dependencies.

```html
<script src="button.js"></script>
<kinetix-button>Confirm</kinetix-button>
<kinetix-button variant="secondary">Cancel</kinetix-button>
```

```js
const el = document.querySelector('kinetix-button');
el.addEventListener('click', async () => {
  await save();
  el.done();          // a check lands on it, with a glint, and goes after 1.8 seconds
});
el.done(0);           // ...or stays until the next click
el.impact();          // play the click reaction without a click
el.disabled = true;
```

| attribute | what it sets | default |
|---|---|---|
| `variant` | `primary`, `secondary`, `outline`, `ghost`, or `destructive` | `primary` |
| `size` | `sm` (`34px`), `md` (`40px`), or `lg` (`46px`) | `md` |
| `type` | `submit` submits the form it is in | `button` |
| `disabled` | like a button's | off |

- **The text inside is the label.** It is a real `<button>` in the shadow root, so it takes focus, Space and Enter, and its click reaches your listener.
- **`done()` is yours to call.** The click plays the impact whatever happens next; the check is the part that says it worked, so call it only when it did.
- **Styling:** `kinetix-button::part(button)` reaches the button.

## What happens

| you | it |
|---|---|
| press | squashes slightly on a spring |
| release | springs back with a thin `pulseRing` and `hudLock` around the perimeter |
| `done()` | a check grows on the end of the label, with a `nodeGlint` and two directional ticks |

## Limits

- **The burst behind it can be clipped.** It is drawn on a canvas inside the element that reaches 160 pixels past each edge; a parent with `overflow: hidden` cuts it off. Everything else is on the page-wide canvas and is not clipped.
- **Custom sizing:** Override `--kx-h-sm`, `--kx-h`, `--kx-h-lg`, `--kx-r`, `--kx-bw`, or `kinetix-button::part(button)`.
- **Checked in headless Chromium** with real touch and key events. Not tried in Safari or Firefox, or with a screen reader.
