# Static Primitives (`primitives.css`)

Zero-JS CSS classes for static layout, typography, tables, alerts, avatars, skeletons, button/input groups, list items, native selects, scroll areas, and form fields. Shares the exact `--kx-*` tokens with all 37 `<kinetix-*>` Web Components and supports Light Titanium, Dark Telemetry (`html.dark` / `[data-theme="dark"]`), and RTL (`[dir="rtl"]`) via CSS logical properties.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/primitives/
```

## Use it

```html
<link rel="stylesheet" href="primitives.css">
```

| primitive | classes |
|---|---|
| Card | `.kx-card`, `.kx-card-header`, `.kx-card-title`, `.kx-card-description`, `.kx-card-action`, `.kx-card-content`, `.kx-card-footer` |
| Table | `.kx-table-wrap`, `.kx-table` (`th`, `td`, `tfoot`, `caption`, `tr[data-state="selected"]`) |
| Separator | `.kx-separator` (`data-orientation="vertical"`) |
| Alert | `.kx-alert` (`data-variant="info\|destructive"`), `.kx-alert-title`, `.kx-alert-description` |
| Avatar | `.kx-avatar` (`data-size="sm\|lg"`), `.kx-avatar-image`, `.kx-avatar-fallback`, `.kx-avatar-badge`, `.kx-avatar-group`, `.kx-avatar-group-count` |
| Breadcrumb | `.kx-breadcrumb`, `.kx-breadcrumb-list`, `.kx-breadcrumb-item`, `.kx-breadcrumb-link`, `.kx-breadcrumb-page`, `.kx-breadcrumb-separator`, `.kx-breadcrumb-ellipsis` |
| Skeleton | `.kx-skeleton` (respects `prefers-reduced-motion`) |
| Kbd | `.kx-kbd`, `.kx-kbd-group` |
| Label | `.kx-label` |
| Aspect Ratio | `.kx-aspect-ratio` (`--kx-ratio`) |
| Empty | `.kx-empty`, `.kx-empty-header`, `.kx-empty-media` (`data-variant="icon"`), `.kx-empty-title`, `.kx-empty-description`, `.kx-empty-content` |
| Field | `.kx-field-set`, `.kx-field-legend`, `.kx-field-group`, `.kx-field` (`data-orientation="vertical\|horizontal\|responsive"`), `.kx-field-content`, `.kx-field-label`, `.kx-field-description`, `.kx-field-separator`, `.kx-field-error` |
| Button Group | `.kx-button-group` (`data-orientation="vertical"`), `.kx-btn`, `.kx-button-group-text`, `.kx-button-group-separator` |
| Input Group | `.kx-input-group`, `.kx-input-group-addon` (`data-align="inline-start\|inline-end\|block-start\|block-end"`), `.kx-input-group-text`, `.kx-input-group-input`, `.kx-input-group-textarea`, `.kx-input-group-button` |
| Item | `.kx-item-group`, `.kx-item` (`data-variant="default\|outline\|muted"`, `data-size="sm"`), `.kx-item-media` (`data-variant="icon\|image"`), `.kx-item-content`, `.kx-item-title`, `.kx-item-description`, `.kx-item-actions`, `.kx-item-header`, `.kx-item-footer`, `.kx-item-separator` |
| Native Select | `.kx-native-select-wrap`, `.kx-native-select` (`data-size="sm"`), `.kx-native-select-icon` |
| Scroll Area | `.kx-scroll-area` |
