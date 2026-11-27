# Toast

Sonner-style multi-toast stack with spring physics, status variants, swipe-to-dismiss, action button, and HUD lock.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/toast/
```

## Use it

```html
<script src="toast.js"></script>
<kinetix-toast position="bottom-right" max="3"></kinetix-toast>
```

```js
el.show('Saved successfully!');
el.success('Deployed', { description: 'EU-West cluster' });
el.error('Failed', { action: { label: 'Retry', onClick: () => retry() } });
el.hide();
el.clear();
```

| attribute | what it sets | default |
|---|---|---|
| `position` | fixed viewport corner (`bottom-right`, `bottom-left`, `bottom-center`, `top-right`, `top-left`, `top-center`) | inline |
| `max` | maximum stacked toasts (`1` to `8`) | `3` |
| `duration` | auto-dismiss seconds | `2.6` |
| `message` | fallback text when `show()` is called with no arguments | `Saved successfully!` |

- **Properties & methods:** `el.open`, `el.count`, `el.max`, `el.show(text | opts)`, `el.success()`, `el.error()`, `el.warn()`, `el.info()`, `el.hide()`, `el.dismiss(id)`, `el.clear()`.
- **Events:** `kinetix:action` (`detail: { id, title, variant }`).
- **Styling:** `::part(stack)`, `::part(toast)`, `::part(action)`, `::part(close)`.
