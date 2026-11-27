# Kinetix UI

Precision UI controls with subtle hard-offset cel shadows, spring physics, and restrained HUD telemetry effects. **40 single-file Web Components** + **17 static CSS primitives** with zero dependencies.

- **Live Documentation & Component Browser:** https://kinetix-ui-eta.vercel.app
- **All 40 Live Matrix:** https://kinetix-ui-eta.vercel.app/gallery/
- **Static Primitives Showcase:** https://kinetix-ui-eta.vercel.app/primitives/
- **Robot Telemetry Lab:** https://kinetix-ui-eta.vercel.app/robot/

## Preview

![Kinetix UI Documentation Browser (Light Titanium)](docs/assets/overview-light.png)

![Kinetix UI Documentation Browser (Dark Telemetry)](docs/assets/overview-dark.png)

![Kinetix UI Component Browser & API Reference](docs/assets/component-browser.png)

## Components

| | element | what happens |
|---|---|---|
| [Button](button/) | `<kinetix-button>` | Tactile spring press, HUD lock, and pulse ring. `done()` lands a check with a node glint. |
| [Toggle](toggle/) | `<kinetix-toggle>` | Compact `44×24px` spring switch with pulse ring and HUD lock. |
| [Slider](slider/) | `<kinetix-slider>` | Spring thumb with `tabular-nums` readout pill and arc trace on fast release. |
| [Checkbox](checkbox/) | `<kinetix-checkbox>` | `20×20px` checkbox with spring pop, pulse ring, and HUD lock. |
| [Radio](radio/) | `<kinetix-radio>` | `20×20px` radio group with spring core dot, pulse ring, and arc trace. |
| [Input](input/) | `<kinetix-input>` | `40px` text field with spring focus feedback and HUD lock. |
| [Tabs](tabs/) | `<kinetix-tabs>` | Segmented tab bar with spring indicator and HUD lock on land. |
| [Progress](progress/) | `<kinetix-progress>` | `14px` telemetry bar with tick ruler, scan head, and HUD lock completion. |
| [Rating](rating/) | `<kinetix-rating>` | Five stars with spring pop, pulse ring, and HUD lock at five. |
| [Toast](toast/) | `<kinetix-toast>` | Sonner-style multi-toast stack with variants, swipe-to-dismiss, action button, and HUD lock. |
| [Tooltip](tooltip/) | `<kinetix-tooltip>` | Spring hint popover with hard-offset shadow and HUD lock. |
| [Robot](robot/) | `<kinetix-robot>` | Interactive multi-part SVG mascot with 1:1 drag-and-release velocity handoff, OLED boot, and 4 shells. |
| [Gauge](gauge/) | `<kinetix-gauge>` | Radial telemetry meter with spring needle, threshold alerts (`warn`/`crit`), and HUD lock. |
| [Badge](badge/) | `<kinetix-badge>` | Live status pill (`online`, `sync`, `warn`, `error`, `offline`) with radar ping and HUD lock. |
| [Drawer](drawer/) | `<kinetix-drawer>` | Slide-over drawer (`right`/`bottom`) with spring slide and 1:1 swipe-to-dismiss. |
| [Terminal](terminal/) | `<kinetix-terminal>` | Command and log block with HUD lock and copy glint. |
| [Dialog](dialog/) | `<kinetix-dialog>` | Modal & alert dialog (`alert` mode) with spring scale-in, HUD lock, and focus trap. |
| [Select](select/) | `<kinetix-select>` | Form-associated dropdown with spring menu, `<optgroup>`, keyboard nav, and HUD lock. |
| [Dropdown Menu](dropdown-menu/) | `<kinetix-dropdown-menu>` | Action menu with checkbox/radio items, shortcuts, destructive variant, and HUD lock. |
| [Accordion](accordion/) | `<kinetix-accordion>` | Collapsible sections with interruptible spring height, keyboard nav, and HUD lock. |
| [Popover](popover/) | `<kinetix-popover>` | Floating panel with origin-aware spring entrance, focus management, and HUD lock. |
| [Command](command/) | `<kinetix-command>` | Searchable command palette (inline or `dialog` mode) with instant filtering and HUD lock. |
| [Combobox](combobox/) | `<kinetix-combobox>` | Searchable select (single or `multiple` chips) with form association and HUD lock. |
| [Context Menu](context-menu/) | `<kinetix-context-menu>` | Right-click action menu anchored at pointer coordinates with checkbox/radio items and HUD lock. |
| [Hover Card](hover-card/) | `<kinetix-hover-card>` | Rich preview card on hover/focus with intent delays and HUD lock. |
| [Collapsible](collapsible/) | `<kinetix-collapsible>` | Single disclosure container with interruptible spring height and HUD lock. |
| [Toggle Group](toggle-group/) | `<kinetix-toggle-group>` | Single or multi-select segmented toggle buttons with form association and HUD lock. |
| [Textarea](textarea/) | `<kinetix-textarea>` | Multi-line text field with autoresize, character counter, and HUD lock. |
| [Input OTP](input-otp/) | `<kinetix-input-otp>` | Grouped one-time passcode slots with paste support, spring pop, and completion glint. |
| [Pagination](pagination/) | `<kinetix-pagination>` | Page navigation with sliding spring indicator, smart ellipsis, and HUD lock. |
| [Spinner](spinner/) | `<kinetix-spinner>` | Clock-synced telemetry spinner (`ring`/`orbit`/`bars`) with completion morph. |
| [Carousel](carousel/) | `<kinetix-carousel>` | Spring-driven slide carousel with 1:1 pointer drag, velocity handoff, and HUD lock. |
| [Calendar](calendar/) | `<kinetix-calendar>` | Date & range picker with spring month slide, keyboard grid nav, and HUD lock. |
| [Menubar](menubar/) | `<kinetix-menubar>` | Horizontal menu bar with hover-switch, checkbox/radio items, and HUD lock. |
| [Navigation Menu](navigation-menu/) | `<kinetix-navigation-menu>` | Site navigation bar with shared morphing spring viewport and HUD lock. |
| [Resizable](resizable/) | `<kinetix-resizable>` | Split panel group with 1:1 drag handles, keyboard resize, and spring reset. |
| [Sidebar](sidebar/) | `<kinetix-sidebar>` | Collapsible app navigation shell with spring icon rail, mobile drawer fallback, and HUD lock. |
| [Date Picker](date-picker/) | `<kinetix-date-picker>` | Form-associated popover date & range picker with `Intl` formatting and spring calendar. |
| [Data Table](data-table/) | `<kinetix-data-table>` | Sortable, searchable, selectable, and paginated data table from semantic HTML. |
| [Dropzone](dropzone/) | `<kinetix-dropzone>` | Form-associated drag-and-drop file picker with validation, spring lift, and HUD lock. |

## Static Primitives (`primitives.css`)

For non-interactive layout and typography primitives, load [primitives.css](primitives.css) (`<link rel="stylesheet" href="primitives.css">`) alongside any `<kinetix-*>` component. It shares the exact `--kx-*` tokens (Light Titanium + `html.dark` Dark Telemetry) and provides `.kx-*` classes for:

- **Layout & Containers:** `.kx-card` (`header`, `title`, `description`, `action`, `content`, `footer`), `.kx-separator` (`horizontal` / `data-orientation="vertical"`), `.kx-aspect-ratio` (`--kx-ratio`), `.kx-empty` (`header`, `media`, `title`, `description`, `content`), `.kx-scroll-area`, `.kx-item-group` / `.kx-item`
- **Data & Feedback:** `.kx-table-wrap` / `.kx-table`, `.kx-alert` (`default`, `info`, `destructive`), `.kx-skeleton` (respects `prefers-reduced-motion`)
- **Navigation & Identity:** `.kx-breadcrumb` (`list`, `item`, `link`, `page`, `separator`, `ellipsis`), `.kx-avatar` (`sm`/`lg`, `badge`, `group`, `group-count`), `.kx-kbd` / `.kx-kbd-group`, `.kx-button-group`
- **Forms & RTL:** `.kx-label`, `.kx-native-select-wrap` / `.kx-native-select`, `.kx-input-group` (`addon`, `input`, `textarea`, `button`), `.kx-field-set`, `.kx-field-legend`, `.kx-field-group`, `.kx-field` (`vertical`/`horizontal`/`responsive`), `.kx-field-description`, `.kx-field-separator`, `.kx-field-error`, plus CSS logical properties for `[dir="rtl"]`

See [primitives/](primitives/) for a live showcase composed with Kinetix Web Components.

## Customization & Theming

Every component and static primitive shares zero-specificity `--kx-*` CSS custom properties (`:where(:root)` and `:where(html.dark, [data-theme="dark"])`), so your own `:root` or `html.dark` overrides always win. Canvas HUD effects (`hudLock`, `pulseRing`, `nodeGlint`, `arcTrace`) automatically sync from `--kx-pri`, `--kx-acc`, `--kx-soft`, `--kx-ink`, and `--kx-card`.

```css
:root {
  --kx-pri: #047857;
  --kx-acc: #0f766e;
  --kx-soft: #a7f3d0;
  --kx-r: 4px;
  --kx-bw: 1px;
  --kx-h: 40px;
  --kx-font: "Plus Jakarta Sans", system-ui, sans-serif;
  --kx-fx: 1; /* set 0 to disable canvas HUD effects while keeping springs */
}
```

- **Runtime presets & API:** `KinetixFX.setTheme('emerald' | 'amber' | 'violet' | 'titanium')` or `KinetixFX.setTheme({ '--kx-pri': '#5b21b6', '--kx-r': '4px' })`; toggle canvas effects with `KinetixFX.fx = false` or `<html data-kx-fx="off">`.
- **Shadow DOM parts:** Style internal elements directly via `::part(...)` (e.g. `kinetix-button::part(button)`, `kinetix-dialog::part(panel)`, `kinetix-data-table::part(table)`).
- **Variants & sizes:** `<kinetix-button>` supports `variant="primary|secondary|outline|ghost|destructive"` and `size="sm|md|lg"`; `<kinetix-input>` and `<kinetix-select>` support `size="sm|md|lg"`.
- **Default look:** Titanium/Cobalt light palette (`#f6f8fc` page, `#0b1224` ink, `#1e40ff` cobalt, `#0891b2` cyan focus/accent, `1px` borders via `--kx-line` `#cbd5e1` and `--kx-border` `#7c8ba5`, `1px 2px 0 #c7d7fe` subtle offset shadow) with automatic Dark Telemetry support via `html.dark` or `[data-theme="dark"]`.
## Try them

Live: https://kinetix-ui-eta.vercel.app

Or run locally:

```sh
python3 -m http.server 8000     # from this folder
# open http://localhost:8000/          (Documentation & Component Browser)
# open http://localhost:8000/gallery/  (All 40 Live Matrix)
```

## Use one

Each is a single file that defines an element. Install it with the shadcn CLI, which puts the file in `public/kinetix-ui/`:

```sh
npx shadcn add Ridlo543/kinetix-ui/button
npx shadcn add Ridlo543/kinetix-ui/toggle
npx shadcn add Ridlo543/kinetix-ui/select
npx shadcn add Ridlo543/kinetix-ui/react   # React 18/19 wrapper + .d.ts
npx shadcn add Ridlo543/kinetix-ui/types   # DOM, React JSX, and Vue .d.ts
# ...all 40 components + primitives in registry.json
```

Or copy the file into your project by hand. Then load it with a plain script tag and use its element:

```html
<script src="button.js"></script>
<kinetix-button>Confirm</kinetix-button>

<script src="toggle.js"></script>
<kinetix-toggle label="Notifications"></kinetix-toggle>

<script src="progress.js"></script>
<kinetix-progress label="Uploading"></kinetix-progress>   <!-- then el.set(0.4) -->
```

Each folder's README lists the attributes, properties and events. The value controls (toggle, slider, checkbox, radio, input, rating, select) work inside a `<form>` like the native ones.

**How the files share.** Each file carries its own copy of the core (springs, the effects layer, base styles, about 10 KB). The first one loaded sets `window.KinetixFX` and the others reuse it, so any mix of them on a page shares one canvas and one animation loop.

For agents, [llms.txt](llms.txt) lists every file and what it is. In the gallery each control has its tag snippet and a "Copy a prompt for your agent" button; the prompt points a coding agent at the real file and tells it to wire it in, not redraw it.

## Frameworks & TypeScript

- **React 18/19 & Next.js App Router:** Use [react/index.js](react/index.js) (`'use client'`, `forwardRef`, upgrade-safe property sync, `kinetix:*` event bridging, `loadKinetix()`, `useKinetixEvent()`) with [react/index.d.ts](react/index.d.ts) and [types/kinetix.d.ts](types/kinetix.d.ts). For raw `<kinetix-*>` JSX tags, import [types/react.d.ts](types/react.d.ts). All 40 component scripts guard `typeof window !== 'undefined'` for SSR safety.
- **Vue 3, Nuxt & Laravel Inertia Vue:** Set `isCustomElement: (tag) => tag.startsWith('kinetix-')` in Vite/Nuxt and import [types/vue.d.ts](types/vue.d.ts) for Volar autocomplete.
- **Laravel Blade, Ruby on Rails & Static HTML:** Load `primitives.css` and any `<name>.js` script tag; all 14 form-associated controls submit natively inside `<form>` via `ElementInternals`.

## Make your own

`skills/kinetix-ui/` is the workflow these were made by, written as a skill for a coding agent. It has four files:

- `SKILL.md` is the workflow and the rules.
- `core.js` is the core every component is built on.
- `starter.html` is the smallest whole example, a like button.
- `look.mjs` stops the clock, steps a reaction to chosen moments and saves the frames side by side.

## Working on this repo

- `core.js` is the source of the shared core. After editing it, run `node tools/build.mjs`, which copies it into every component file (between the `// >>> kinetix core` markers) and into the skill. `node tools/build.mjs --check` exits 1 if any file is out of date.
- `node tools/test.mjs http://localhost:8000/gallery/` drives every control with real touch and key events at phone width, checks form values and sideways scroll, and exits 1 on a failure. `node tools/shot.mjs URL OUT W H SCALE` takes a full-page screenshot. Both need Chrome or Chromium (`CHROME=...` if it is somewhere unusual).

## Limits

- **Checked in headless Chromium,** with real touch and key events and frame-by-frame sheets. Not yet tried in Safari or Firefox, on a real phone, or with a screen reader.
- **The effects canvas sits on top of everything,** at the highest z-index, and ignores the pointer. Effects can fly over a modal or a sticky header.
- **Effects behind a control are drawn inside it** (the button's and the progress bar's bursts, the five-star burst) and are cut off by a parent with `overflow: hidden`.
- **Reduced motion** turns every effect off; the springs and the state changes stay.

## Architecture & Credits

- **Runtime & Engine:** Built from scratch on **Vanilla Web Components** (`Custom Elements v1`, `Shadow DOM`, `ElementInternals`), a custom `Spring` physics + Canvas 2D HUD engine (`core.js`), and zero-JS CSS (`primitives.css`). Zero React, Radix UI, or Tailwind CSS runtime dependencies.
- **API & Proportion Reference:** Component taxonomy, proportions (`40px` control height, `14px` text, `8px` radius), WAI-ARIA keyboard contracts, and `registry.json` schema follow [shadcn/ui](https://ui.shadcn.com) conventions without bundling React or Radix.
- **Origin:** Core spring/canvas architecture (`core.js`, `tools/`) and the initial 11 controls were adapted from [finktheartist/sakuga-vfx](https://github.com/finktheartist/sakuga-vfx) (MIT), then re-engineered and expanded into Kinetix UI with 29 additional components, `primitives.css`, `robot`, theming API, and the documentation browser.

## License

MIT. See [LICENSE](LICENSE).
