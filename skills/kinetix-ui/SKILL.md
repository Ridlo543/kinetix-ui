---
name: kinetix-ui
description: Build, change or wire in precision UI controls with spring physics, subtle hard-offset cel shadows, and restrained HUD telemetry effects using the Kinetix UI core. Use when asked to add one of the kinetix-* components to an app, to change how one reacts, to re-theme them, or to make a new control in the same style. Covers the core's effects, the rules the set follows, and the frame-by-frame look that has to happen before calling it done.
---

# Kinetix UI

A Kinetix control is a standards-compliant UI control (a button, switch, select, dialog, dropdown menu, or accordion) sized to modern web proportions (`40px` control height, `14px` text, `8px` radius, `1px` border via `--kx-line`/`--kx-border`, `1px 2px 0` hard-offset shadow) that moves on springs and fires restrained HUD telemetry effects on one shared canvas over the page.

This skill comes with four files:

- `core.js` — the shared core: `Spring`, the effects layer, the Titanium/Cobalt palette (`--kx-*`), and `Base`, a custom-element base class with one shared clock.
- `starter.html` — the smallest whole example, a like button. Copy it to start a new one.
- `look.mjs` — stops the clock, steps a reaction to chosen moments and saves the frames side by side, so you can read them.

If the job is only to put an existing component into an app, skip to **Wire it in** and **Check it**.

## 1. Decide four things before animating

1. **The control.** It must still work as an accessible control with every effect switched off: real `<button>`, `<input>`, `role="switch"`, `role="dialog"`, `role="combobox"`, or `role="menu"` semantics, with keyboard navigation and focus management.
2. **The beats.** Keep high-frequency controls (`input`, `select`, `checkbox`, `radio`, `tabs`, `tooltip`) quiet and crisp: spring motion + thin perimeter `hudLock` or `pulseRing`. Reserve `nodeGlint` and `ticks` for completion or confirmation moments (`button.done()`, `progress` 100%, `rating` 5, `terminal.copy()`).
3. **Readability first.** Never sweep opaque lines or particles across text the user is reading. Effects frame the perimeter or anchor to corners/icons.
4. **What is real and what is drawn.** State changes happen immediately; effects only reinforce them.

## 2. The core

Load `core.js` and everything is on `window.KinetixFX`:

- **Motion:** `new Spring(x, stiffness, damping)`, then set `.to` and call `.step(dt)` every frame. `squashy(button, { low, wide })` gives a press that squashes while held and overshoots on release; call its `step(dt)` in `frame()`.
- **Effects,** all in page coordinates (use `at(el, fx, fy)` to get a point on an element): `hudLock` (corner reticle brackets), `pulseRing` (expanding/contracting ring), `arcTrace` (sweeping arc), `nodeGlint` (crosshair glint), `ticks` (directional wedges), `lines` (velocity streaks), `gridPing`, `scanSweep`, `dataSparks`. Pass `{ layer }` to draw on a component's `backLayer()`.
- **Timing:** `later(ms, fn)` runs on the shared clock, not on `setTimeout`, so `look.mjs` can step it. Use it for every delay.
- **The base class:** extend `Base`, give it `static css`, `render()` (the shadow HTML), `setup()` (listeners, springs) and `frame(dt)`. `backLayer()` gives a canvas inside the element, behind the control. `static formAssociated = true` gets `this.internals` for forms. `static fromChildren = true` waits for light DOM children before rendering.
- **Colours & customization:** `P` is the effects palette and syncs automatically from `--kx-*` CSS variables (`--kx-ink`, `--kx-card`, `--kx-line`, `--kx-border`, `--kx-pri`, `--kx-acc`, `--kx-danger`, `--kx-success`, `--kx-warn`, `--kx-font`, `--kx-mono`, `--kx-h`, `--kx-r`, `--kx-bw`, `--kx-sh`, `--kx-fx`). Built-in `html.dark` / `[data-theme="dark"]` tokens and `KinetixFX.setTheme()` work out of the box.

## 3. The rules

- **Precision proportions.** Standard controls align to `40px` height (`14px` text, `8px` radius, `1px` border, `1px 2px 0` shadow); checkboxes and radios are `20×20px`; switches are `44×24px`. Use `--kx-line` for structural containers and `--kx-border` (`>= 3:1` WCAG 1.4.11) for interactive control boundaries.
- **Never `scale(0)`.** Popovers, tooltips, menus, and dialogs enter from `scale(0.92–0.96)` + `opacity: 0` with origin-aware `transform-origin`.
- **Springs, not keyframes,** for anything interactive or interruptible. Reversing mid-flight preserves velocity.
- **The control is plain at rest.** No idle animation unless explicitly opted in (e.g. `<kinetix-badge pulse>`).
- **Reduced motion.** The core drops canvas effects when `prefers-reduced-motion` is set. Make sure state changes still complete immediately.

## 4. Look before you say it is done

A component that runs without errors has told you nothing about how it reacts.

1. Serve the folder and run `look.mjs` on the page, with `--act` to press, click or drag at the right moment:

   ```sh
   node look.mjs "http://localhost:8000/starter.html" --select like-button --act "0:document.querySelector('like-button').shadowRoot.querySelector('button').click()" --times 0,0.05,0.12,0.25,0.45,0.8
   ```

2. Open the sheet and read each frame: is the hit frame clear, does anything cover the label, does each effect settle cleanly without floating artifacts.
3. Fix what you see and look again.

## 5. Wire it in

- **One file per component.** Each component file carries a copy of the core between its `// >>> kinetix core` markers, so it works on its own; the first one loaded sets `window.KinetixFX`, the rest reuse it. When you change `core.js`, run `node tools/build.mjs` in the repo to stamp it into every file.
- **Load it with a plain script tag,** not as a module, and do not split or rewrite it.
- **Attributes and properties for state, events for what happened:** `change` for value controls (they also work in forms), `click` for buttons, `kinetix:*` custom events (`kinetix:done`, `kinetix:open`, `kinetix:close`, `kinetix:select`, `kinetix:change`, `kinetix:copy`, `kinetix:threshold`, `kinetix:status`).
- **Customize via tokens and parts, not by editing effects:** Override `--kx-*` variables on `:root` / `html.dark`, call `KinetixFX.setTheme()`, or style `::part(...)` hooks. Set `--kx-fx: 0` or `data-kx-fx="off"` to disable canvas effects while keeping springs.

## 6. Check it

Use it the way a person would, in a real browser, and report each separately.

- **Pointer and touch:** real presses and drags sent through the DevTools protocol (`Input.dispatchTouchEvent`, `Input.dispatchMouseEvent`), not calls into the code. `tools/test.mjs` in the repo does this for every component.
- **Keyboard:** Tab to it, then the keys that should work it (`ArrowUp`/`ArrowDown`/`Home`/`End`/`Escape`/`Enter`/`Space`).
- **Two widths:** a desktop width and 390 pixels, with no sideways scroll.
- **Forms:** if it has a value, `new FormData(form)` should contain it.

## 7. Say what is true

- **What it does now.**
- **What you checked, and how.** "Stepped frame by frame with look.mjs" is not "watched it at real speed". Say which.
- **What is still weak.** Name the frames or beats that do not read.
