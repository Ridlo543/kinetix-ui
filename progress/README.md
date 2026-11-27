# Progress

A `14px` telemetry progress bar with a tick ruler, milestone squares, and scan head. Reaching 100% triggers `hudLock`, `pulseRing`, and `nodeGlint`.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/progress/
```

The page plays a pretend load. Drag the slider under it to drive it yourself.

## Use it

```html
<script src="progress.js"></script>
<kinetix-progress label="Uploading photos"></kinetix-progress>
```

```js
upload.onprogress = (e) => el.set(e.loaded / e.total);
el.addEventListener('kinetix:done', () => showResult());
el.set(0.5, true);   // straight there, no easing
el.reset();          // back to 0 for the next task
el.value; el.done;
```

| attribute | what it sets | default |
|---|---|---|
| `label` | what a screen reader calls it | Loading |
| `value` | progress from 0 to 1 | 0 |
| `done-label` | the words at the end | Complete ✓ |
| `demo` | plays a pretend load on a loop; click restarts it | off |

- **One number drives it.** The bar eases toward what you give it (at least 12% a second, at most 90%).
- **`kinetix:done` fires once,** when the bar itself reaches the end, a moment after you `set(1)`. Going backwards (a lower number) clears it.
- **Size:** 280 pixels wide (`--kx-progress-width`). It keeps 26 pixels above the bar for the completion lock and about 60 below for the ruler and percentage.
- **Off screen it stops drawing.** The bar still fills.
- **Don't ship `demo`.**

## Limits

- **No indeterminate look.** Without numbers it sits at 0.
- **No failed look.** If the task fails, show that next to it and `reset()`.
