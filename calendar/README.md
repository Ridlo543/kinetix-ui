# Calendar

Form-associated date and range picker with spring month slide, keyboard grid navigation, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/calendar/
```

## Use it

```html
<script src="calendar.js"></script>
<kinetix-calendar name="date" value="2026-11-27" label="Deployment date"></kinetix-calendar>
<kinetix-calendar mode="range" start="2026-11-10" end="2026-11-16" caption-layout="dropdown"></kinetix-calendar>
```

| attribute | what it sets | default |
|---|---|---|
| `mode` | `single` or `range` | `single` |
| `value` | ISO date `YYYY-MM-DD` (or `start/end` in range mode) | `""` |
| `start` / `end` | range endpoints (`YYYY-MM-DD`) | `""` |
| `month` | visible month (`YYYY-MM`) | current month |
| `min` / `max` | selectable date bounds (`YYYY-MM-DD`) | none |
| `week-starts-on` | `0` (Sunday) through `6` (Saturday) | `0` |
| `caption-layout` | `label` or `dropdown` | `label` |
| `disabled` | disables interaction | off |
| `label` | accessible grid label | `Calendar` |

- **Properties:** `el.mode`, `el.value`, `el.start`, `el.end`, `el.disabled`.
- **Events:** `change`, `kinetix:change` (`detail: { value, start, end, date }`).
- **Styling:** `::part(calendar)`, `::part(header)`, `::part(prev)`, `::part(caption)`, `::part(next)`.
