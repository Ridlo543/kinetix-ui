# Robot

Interactive multi-part SVG mascot with 2.5D visor parallax, Bezier servo limbs, 1:1 drag-and-release velocity handoff, OLED boot, and 4 shells.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/robot/
```

## Use it

```html
<script src="robot.js"></script>
<kinetix-robot state="idle" shell="titanium"></kinetix-robot>
```

| attribute | what it sets | default |
|---|---|---|
| `state` | `idle`, `wave`, `scan`, `alert`, `sleep`, or `overdrive` | `idle` |
| `shell` | `titanium`, `cyber`, `cobalt`, or `studio` | `titanium` |
| `paused` | pauses idle levitation and blink loop | off |
| `draggable` | set `"false"` to disable 1:1 drag and fling | `true` |

- **Properties & methods:** `el.state`, `el.shell`, `el.paused`, `el.draggable`, `el.telemetry`, `el.boot()`, `el.pulse()`, `el.setMotionPaused(paused)`.
- **Events:** `robot:dragstart`, `robot:dragend`, `robot:motion`, `robot:boot`, `robot:state`, `robot:pulse`.
- **Styling:** `--kx-robot-size`.
