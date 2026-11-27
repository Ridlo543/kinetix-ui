# Carousel

Spring-driven slide carousel with 1:1 pointer drag, rubber-band edges, velocity handoff, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/carousel/
```

## Use it

```html
<script src="carousel.js"></script>
<kinetix-carousel label="Slides">
  <div>Slide 1</div>
  <div>Slide 2</div>
  <div>Slide 3</div>
</kinetix-carousel>
```

| attribute | what it sets | default |
|---|---|---|
| `index` | active zero-based slide index | `0` |
| `loop` | wraps past first and last slides | off |
| `orientation` | `horizontal` or `vertical` | `horizontal` |
| `dots` | set `"false"` to hide dot indicators | shown |
| `label` | accessible region label | `Carousel` |

- **Properties & methods:** `el.index`, `el.loop`, `el.orientation`, `el.count`, `el.go(i)`, `el.prev()`, `el.next()`.
- **Events:** `change`, `kinetix:change` (`detail: { index, count }`).
- **Styling:** `::part(carousel)`, `::part(viewport)`, `::part(track)`, `::part(controls)`, `::part(prev)`, `::part(next)`, `::part(dots)`, `::part(count)`.
