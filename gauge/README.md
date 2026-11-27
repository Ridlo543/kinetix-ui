# Gauge

Radial telemetry meter with spring needle, threshold alerts (`warn`/`crit`), and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/gauge/
```

## Use it

```html
<script src="gauge.js"></script>
<kinetix-gauge value="64" min="0" max="100" warn="70" crit="90" unit="%" label="CPU Load"></kinetix-gauge>
```

| attribute | what it sets | default |
|---|---|---|
| `value` | current numeric reading | `0` |
| `min` / `max` | scale bounds | `0` / `100` |
| `warn` / `crit` | warning and critical thresholds | `70` / `90` |
| `unit` | unit suffix | `%` |
| `label` | caption below readout | `Load` |

- **Properties & methods:** `el.value`, `el.min`, `el.max`, `el.warn`, `el.crit`, `el.ping()`.
- **Events:** `kinetix:threshold` (`detail: { zone, value }`), `kinetix:ping` (`detail: { value, zone }`).
- **Styling:** `::part(gauge)`, `::part(value)`, `::part(label)`.
