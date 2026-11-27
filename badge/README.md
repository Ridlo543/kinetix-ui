# Badge

Live status pill with hard-offset cel shadow, radar ping, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/badge/
```

## Use it

```html
<script src="badge.js"></script>
<kinetix-badge status="online" pulse>Cluster Healthy</kinetix-badge>
```

| attribute | what it sets | default |
|---|---|---|
| `status` | `online`, `sync`, `warn`, `error`, or `offline` | `online` |
| `pulse` | enables periodic radar ring pulse (disabled under `prefers-reduced-motion`) | off |

- **Properties & methods:** `el.status`, `el.pulse`, `el.ping()`.
- **Events:** `kinetix:status` (`detail: { status }`).
- **Styling:** `::part(badge)`.
