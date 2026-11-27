# Date Picker

Form-associated popover date and range picker with `Intl.DateTimeFormat` display, spring calendar, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/date-picker/
```

## Use it

```html
<script src="date-picker.js"></script>
<kinetix-date-picker name="date" value="2026-11-27" clearable label="Release date"></kinetix-date-picker>
<kinetix-date-picker mode="range" start="2026-11-10" end="2026-11-16" caption-layout="dropdown"></kinetix-date-picker>
```

| attribute | what it sets | default |
|---|---|---|
| `mode` | `single` or `range` | `single` |
| `value` | ISO date `YYYY-MM-DD` (or `start/end` in range mode) | `""` |
| `start` / `end` | range endpoints (`YYYY-MM-DD`) | `""` |
| `min` / `max` | selectable date bounds (`YYYY-MM-DD`) | none |
| `week-starts-on` | `0` (Sunday) through `6` (Saturday) | `0` |
| `caption-layout` | `label` or `dropdown` | `label` |
| `placeholder` | trigger placeholder text | `Pick a date…` |
| `clearable` | shows clear button when a date is selected | off |
| `locale` | `Intl.DateTimeFormat` locale tag | `en-US` |
| `open` | opens or closes the calendar popover | off |
| `disabled` | disables trigger interaction | off |
| `label` | accessible trigger label | `Date picker` |

- **Properties:** `el.mode`, `el.value`, `el.start`, `el.end`, `el.open`, `el.disabled`.
- **Events:** `change`, `kinetix:change` (`detail: { value, start, end, date }`), `kinetix:open`, `kinetix:close`.
- **Styling:** `--kx-date-picker-width`, `::part(trigger)`, `::part(value)`, `::part(content)`.
