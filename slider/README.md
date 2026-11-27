# Slider

A precision range slider with a spring thumb and `tabular-nums` readout pill. Fast drags emit subtle velocity lines and release with an `arcTrace` and `pulseRing`.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/slider/
```

## Use it

```html
<script src="slider.js"></script>
<kinetix-slider value="30" label="Volume"></kinetix-slider>
<kinetix-slider min="0" max="10" step="0.5" value="4" unit="" label="Spice" name="spice"></kinetix-slider>
```

```js
el.addEventListener('input', () => console.log(el.value));    // while it moves
el.addEventListener('change', () => console.log(el.value));   // when it is let go
el.value = 80;
```

| attribute | what it sets | default |
|---|---|---|
| `value`, `min`, `max`, `step` | like `<input type="range">` | 50, 0, 100, 1 |
| `label` | what a screen reader calls it | Slider |
| `unit` | shown after the number in the bubble | `%` |
| `name` | sent with its form | none |
| `disabled` | can't be moved | off |

- **Underneath is a real range input,** stretched over the track and transparent, so the keyboard, touch and screen readers get the native control. `value` is a string, like an input's; `valueAsNumber` is the number.
- **Size:** 230 pixels wide; set `--kx-slider-width` to change it. It keeps 24 pixels above for the readout pill.

## Limits

- **The effects need speed.** A slow drag only moves the thumb; velocity lines start above fast drag speeds.
- **Horizontal only.**
