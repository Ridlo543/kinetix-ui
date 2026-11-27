// Kinetix Toast: Sonner-style multi-toast stack with spring physics, variants, swipe-to-dismiss, action button, and HUD lock.
// One file, no dependencies. Load it with a script tag, put <kinetix-toast></kinetix-toast> on the page, and call el.show('Saved!').
// Supports el.show(text | { title, description, variant, duration, action }), el.success/error/warn/info(), position, max, and el.clear().
(() => {
function component(fx) {
const { Spring, clamp, at, esc, pulseRing, hudLock, nodeGlint } = fx;

const ICONS = {
  default: '<path d="M3.5 10.5l4.5 4.5 8.5-10"/>',
  success: '<path d="M3.5 10.5l4.5 4.5 8.5-10"/>',
  info: '<circle cx="10" cy="10" r="7"/><path d="M10 9v4.5M10 6.5h.01"/>',
  warn: '<path d="M10 3L17.5 16H2.5z"/><path d="M10 8v3.5M10 13.8h.01"/>',
  error: '<circle cx="10" cy="10" r="7"/><path d="M7.5 7.5l5 5M12.5 7.5l-5 5"/>',
};
const COLORS = {
  default: 'var(--kx-pri)',
  success: 'var(--kx-success, #15803d)',
  info: 'var(--kx-info, #0891b2)',
  warn: 'var(--kx-warn, #b45309)',
  error: 'var(--kx-danger, #dc2626)',
};

let seq = 0;

class KinetixToast extends fx.Base {
  static observedAttributes = ['position', 'max', 'duration', 'message'];
  static css = `
    :host { display: inline-block; width: 280px; min-height: 48px; max-width: 100%; }
    :host([position]) { position: fixed; z-index: 2147482200; width: min(340px, calc(100vw - 24px)); min-height: 0; pointer-events: none; }
    :host([position="bottom-right"]) { right: 16px; bottom: 16px; }
    :host([position="bottom-left"]) { left: 16px; bottom: 16px; }
    :host([position="bottom-center"]) { left: 50%; bottom: 16px; transform: translateX(-50%); }
    :host([position="top-right"]) { right: 16px; top: 16px; }
    :host([position="top-left"]) { left: 16px; top: 16px; }
    :host([position="top-center"]) { left: 50%; top: 16px; transform: translateX(-50%); }
    .stack { position: relative; width: 100%; min-height: 48px; pointer-events: none; }
    :host([position]) .stack { min-height: 0; }
    .toast {
      position: absolute; left: 0; right: 0; bottom: 0;
      display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px 12px;
      border: var(--kx-bw) solid var(--kx-line); border-radius: var(--kx-r);
      background: var(--kx-card); color: var(--kx-ink); box-shadow: var(--kx-sh);
      font-size: 13.5px; line-height: 1.35; pointer-events: auto;
      touch-action: pan-y; user-select: none; -webkit-user-select: none;
      will-change: transform, opacity;
    }
    :host([position^="top-"]) .toast { bottom: auto; top: 0; }
    .ic {
      display: grid; place-items: center; flex: none; width: 22px; height: 22px;
      border-radius: 6px; background: var(--t-col, var(--kx-pri)); border: var(--kx-bw) solid var(--t-col, var(--kx-pri));
    }
    .ic svg { width: 12px; height: 12px; fill: none; stroke: var(--kx-on-status, #ffffff); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
    .toast[data-variant="default"] .ic svg { stroke: var(--kx-on-pri, #ffffff); }
    .copy { flex: 1; min-width: 0; display: grid; gap: 2px; }
    .msg { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .desc { font-size: 12px; color: var(--kx-dim); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .act {
      flex: none; height: 26px; padding: 0 9px; border: var(--kx-bw) solid var(--kx-border); border-radius: 6px;
      background: var(--kx-track); color: var(--kx-ink); font: 600 12px/1 var(--kx-font);
      cursor: pointer; transition: border-color .12s;
    }
    .act:focus-visible { outline: 2px solid var(--kx-acc); outline-offset: 1px; }
    .x {
      position: relative; flex: none; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 6px;
      background: none; color: var(--kx-dim); font-weight: 700; font-size: 13px;
      cursor: pointer; transition: background .12s, color .12s;
    }
    .x:focus-visible { outline: 2px solid var(--kx-acc); outline-offset: 1px; }
    @media (hover: hover) and (pointer: fine) {
      .act:hover { border-color: var(--kx-pri); }
      .x:hover { background: var(--kx-track); color: var(--kx-ink); }
    }
    @media (hover: none) and (pointer: coarse) {
      .x::after { content: ""; position: absolute; inset: -10px; }
    }`;

  get open() { return this.items ? this.items.some((it) => !it.leaving) : false; }
  get count() { return this.items ? this.items.filter((it) => !it.leaving).length : 0; }
  get max() { return Math.max(1, Math.min(8, +(this.getAttribute('max') || 3) || 3)); }
  get defaultDuration() { const d = +(this.getAttribute('duration') || 2.6); return Number.isFinite(d) && d > 0 ? d : 2.6; }

  render() {
    return `<div class="stack" part="stack" aria-live="polite"></div>`;
  }

  setup() {
    this.stack = this.$('.stack');
    this.items = [];
    this.hovered = false;
    this.stack.addEventListener('pointerenter', () => { this.hovered = true; });
    this.stack.addEventListener('pointerleave', () => { this.hovered = false; });
  }

  show(input, opts = {}) {
    if (!this.stack) return null;
    const cfg = typeof input === 'object' && input !== null
      ? { ...input }
      : { title: input ?? this.getAttribute('message') ?? 'Saved successfully!', ...opts };
    const title = String(cfg.title ?? cfg.message ?? this.getAttribute('message') ?? 'Saved successfully!');
    const desc = cfg.description ? String(cfg.description) : '';
    const variant = ICONS[cfg.variant] ? cfg.variant : 'default';
    const dur = cfg.duration === Infinity ? Infinity : (+(cfg.duration ?? this.defaultDuration) || 2.6);
    const id = ++seq;

    const el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('part', 'toast');
    el.dataset.variant = variant;
    el.style.setProperty('--t-col', COLORS[variant]);
    el.innerHTML = `<span class="ic" aria-hidden="true"><svg viewBox="0 0 20 20">${ICONS[variant]}</svg></span>
      <div class="copy"><span class="msg" role="status">${esc(title)}</span>${desc ? `<span class="desc">${esc(desc)}</span>` : ''}</div>
      ${cfg.action?.label ? `<button class="act" type="button" part="action">${esc(cfg.action.label)}</button>` : ''}
      <button class="x" type="button" part="close" aria-label="Dismiss">✕</button>`;

    const item = {
      id,
      el,
      variant,
      title,
      dur,
      age: 0,
      leaving: false,
      landed: false,
      dragging: false,
      dragX: 0,
      sx: new Spring(-260, 340, 24),
      sy: new Spring(0, 380, 28),
      ss: new Spring(1, 460, 26),
      op: new Spring(1, 420, 28),
    };
    item.sx.x = -260;
    item.sx.v = 920;
    item.sx.to = 0;
    if (fx.calm) { item.sx.x = 0; item.sx.v = 0; }

    el.querySelector('.x').addEventListener('click', () => this.dismiss(id));
    const actBtn = el.querySelector('.act');
    if (actBtn) {
      actBtn.addEventListener('click', () => {
        cfg.action?.onClick?.(id);
        this.emit('kinetix:action', { id, title, variant });
        this.dismiss(id);
      });
    }

    let drag = null;
    el.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || e.button !== 0) return;
      drag = { pid: e.pointerId, x0: e.clientX, t0: performance.now(), lastX: e.clientX, vx: 0 };
      item.dragging = true;
      try { el.setPointerCapture(e.pointerId); } catch {}
    });
    el.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.pid) return;
      const now = performance.now();
      const dt = Math.max(1, now - drag.t0);
      drag.vx = ((e.clientX - drag.lastX) / dt) * 1000;
      drag.lastX = e.clientX;
      drag.t0 = now;
      item.dragX = e.clientX - drag.x0;
    });
    const endDrag = (e) => {
      if (!drag || e.pointerId !== drag.pid) return;
      const dx = item.dragX, vx = drag.vx;
      drag = null;
      item.dragging = false;
      item.sx.x = dx;
      item.sx.v = vx;
      if (Math.abs(dx) > 80 || Math.abs(vx) > 420) {
        item.sx.to = (dx >= 0 ? 1 : -1) * 320;
        this.dismiss(id);
      } else {
        item.sx.to = 0;
      }
    };
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);

    this.stack.append(el);
    this.items.unshift(item);

    // Trim oldest active items beyond max
    const active = this.items.filter((it) => !it.leaving);
    for (let i = this.max; i < active.length; i++) this.dismiss(active[i].id);

    this.layoutStack();
    return id;
  }

  success(title, opts = {}) { return this.show(title, { ...opts, variant: 'success' }); }
  error(title, opts = {}) { return this.show(title, { ...opts, variant: 'error' }); }
  warn(title, opts = {}) { return this.show(title, { ...opts, variant: 'warn' }); }
  info(title, opts = {}) { return this.show(title, { ...opts, variant: 'info' }); }

  hide() {
    const newest = this.items?.find((it) => !it.leaving);
    if (newest) this.dismiss(newest.id);
  }

  dismiss(id) {
    const item = this.items?.find((it) => it.id === id);
    if (!item || item.leaving) return;
    item.leaving = true;
    item.ss.to = 0.88;
    item.op.to = 0;
    const c = at(item.el);
    pulseRing(c.x, c.y, { r0: 24, r1: 10, life: 0.22, w: 1.4 });
    this.layoutStack();
  }

  clear() {
    if (!this.items) return;
    for (const it of [...this.items]) this.dismiss(it.id);
  }

  layoutStack() {
    const top = (this.getAttribute('position') || '').startsWith('top-');
    const dir = top ? 1 : -1;
    let idx = 0;
    for (const it of this.items) {
      if (it.leaving) continue;
      const gap = this.hovered ? idx * 56 : idx * 10;
      it.sy.to = dir * gap;
      it.ss.to = this.hovered ? 1 : Math.max(0.88, 1 - idx * 0.04);
      it.el.style.zIndex = String(100 - idx);
      idx++;
    }
  }

  frame(dt) {
    if (!this.items?.length) return;
    this.layoutStack();
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      if (!it.leaving && !this.hovered) it.age += dt;
      const x = it.dragging ? it.dragX : it.sx.step(dt);
      const y = it.sy.step(dt);
      const sc = it.ss.step(dt);
      const op = clamp(it.op.step(dt), 0, 1);
      const st = it.dragging ? 1 : 1 + Math.min(0.14, Math.abs(it.sx.v) * 0.00025);
      it.el.style.opacity = op.toFixed(3);
      it.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(st * sc).toFixed(4)}, ${(sc / Math.sqrt(st)).toFixed(4)})`;

      if (!it.landed && !it.leaving && x > -12) {
        it.landed = true;
        const c = at(it.el), ic = at(it.el.querySelector('.ic'));
        hudLock(c.x, c.y, { w: c.w, h: c.h, pad: 5, len: 8, life: 0.28 });
        nodeGlint(ic.x, ic.y - 10, { r: 6, life: 0.3 });
      }
      if (!it.leaving && it.dur !== Infinity && it.age > it.dur) {
        this.dismiss(it.id);
      }
      if (it.leaving && (op < 0.03 || fx.calm)) {
        it.el.remove();
        this.items.splice(i, 1);
      }
    }
  }
}
fx.define('kinetix-toast', KinetixToast);
}

// >>> kinetix core
// Kinetix UI core: springs and precision HUD effects layer, shared by every component.
// Each component file carries a copy of this between its core markers, so any one file works on its own. The first one loaded
// sets window.KinetixFX and the others use it. Edit this file, then run `node tools/build.mjs` to stamp it into the components.
(() => {
'use strict';
if (typeof window === 'undefined' || typeof customElements === 'undefined' || window.KinetixFX) return;
const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
const out = (t) => 1 - (1 - t) ** 3, inn = (t) => t * t * t;

// A spring: the thing that makes a control overshoot and settle instead of stopping dead.
class Spring {
  constructor(x = 0, k = 300, d = 20) { this.x = x; this.v = 0; this.to = x; this.k = k; this.d = d; }
  step(dt) { if (!(dt > 0)) return this.x; for (let n = Math.ceil(dt / 0.008), h = dt / n; n--;) { this.v += (-this.k * (this.x - this.to) - this.d * this.v) * h; this.x += this.v * h; } return this.x; }
}

// Palette: P drives canvas effects and syncs automatically from --kx-* CSS variables.
const P = { fill: '#eef4ff', shade: '#9cb6f5', line: '#1e40ff', accent: '#0891b2', ink: '#0b1224' };
const VARS = '--kx-page:#f6f8fc;--kx-card:#ffffff;--kx-ink:#0b1224;--kx-dim:#526384;--kx-soft:#c7d7fe;--kx-line:#cbd5e1;--kx-border:#7c8ba5;--kx-pri:#1e40ff;--kx-pri-ink:#0b1224;--kx-acc:#0891b2;--kx-glow:#00e5ff;--kx-track:#e2e8f0;--kx-danger:#dc2626;--kx-success:#15803d;--kx-warn:#b45309;--kx-info:#0891b2;--kx-on-status:#ffffff;--kx-r:8px;--kx-bw:1px;--kx-h:40px;--kx-h-sm:34px;--kx-h-lg:46px;--kx-ease-out:cubic-bezier(0.23,1,0.32,1);--kx-font:-apple-system,BlinkMacSystemFont,"Inter","Segoe UI",system-ui,sans-serif;--kx-mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;--kx-sh:0 1px 2px rgba(11,18,36,0.06),1px 2px 0 var(--kx-soft);--kx-btn-sh:var(--kx-sh);--kx-btn-line:var(--kx-pri);--kx-alt-sh:var(--kx-sh);--kx-alt-line:var(--kx-border);--kx-tick:var(--kx-ink);--kx-fill:var(--kx-pri);--kx-on-pri:#ffffff;';
const DARK_VARS = 'color-scheme:dark;--kx-page:#080c14;--kx-card:#0e1524;--kx-ink:#e6f1ff;--kx-dim:#93a8c8;--kx-soft:#1e3a8a;--kx-line:#243452;--kx-border:#4b658f;--kx-pri:#00e5ff;--kx-pri-ink:#080c14;--kx-on-pri:#080c14;--kx-acc:#00f0ff;--kx-glow:#00f0ff;--kx-track:#1a2742;--kx-danger:#f87171;--kx-success:#34d399;--kx-warn:#fbbf24;--kx-info:#38bdf8;--kx-on-status:#080c14;--kx-fill:#00e5ff;--kx-sh:0 1px 2px rgba(0,0,0,0.35),1px 2px 0 rgba(30,58,138,0.45);';
// :where() keeps these at zero specificity, so a page's own :root or html.dark overrides always win.
const pageCss = `:where(:root){${VARS}}
:where(html.dark,[data-theme="dark"]){${DARK_VARS}}
canvas.kinetix-fx{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483000}`;
document.head.append(Object.assign(document.createElement('style'), { textContent: pageCss }));

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let calm = reduce.matches; reduce.addEventListener?.('change', (e) => { calm = e.matches; });
const themes = {
  titanium: { '--kx-pri': null, '--kx-acc': null, '--kx-soft': null, '--kx-glow': null, '--kx-on-pri': null },
  emerald: { '--kx-pri': '#047857', '--kx-acc': '#0f766e', '--kx-soft': '#a7f3d0', '--kx-glow': '#34d399', '--kx-on-pri': '#ffffff' },
  amber: { '--kx-pri': '#b45309', '--kx-acc': '#b45309', '--kx-soft': '#fde68a', '--kx-glow': '#fbbf24', '--kx-on-pri': '#ffffff' },
  violet: { '--kx-pri': '#5b21b6', '--kx-acc': '#6d28d9', '--kx-soft': '#ddd6fe', '--kx-glow': '#a78bfa', '--kx-on-pri': '#ffffff' },
};
const THEME_KEYS = ['--kx-pri', '--kx-acc', '--kx-soft', '--kx-glow', '--kx-on-pri', '--kx-r', '--kx-bw', '--kx-h', '--kx-font', '--kx-mono', '--kx-sh', '--kx-fx'];
function syncTheme() {
  const root = document.documentElement;
  if (!root) return;
  const cs = getComputedStyle(root);
  const v = (k, d) => cs.getPropertyValue(k).trim() || d;
  P.fill = v('--kx-card', '#eef4ff');
  P.shade = v('--kx-soft', '#9cb6f5');
  P.line = v('--kx-pri', '#1e40ff');
  P.accent = v('--kx-acc', '#0891b2');
  P.ink = v('--kx-ink', '#0b1224');
  const fxVar = cs.getPropertyValue('--kx-fx').trim();
  if (fxVar === '0' || fxVar === 'off' || root.dataset.kxFx === 'off') api.fx = false;
  else api.fx = true;
}
function setTheme(theme, target = document.documentElement) {
  if (!target) return;
  if (theme === null || theme === 'titanium') {
    for (const k of THEME_KEYS) target.style.removeProperty(k);
    syncTheme();
    return;
  }
  const map = typeof theme === 'string' ? themes[theme] : theme;
  if (!map) return;
  if (typeof theme === 'string') for (const k of THEME_KEYS) target.style.removeProperty(k);
  for (const [k, val] of Object.entries(map)) {
    if (val == null || val === '') target.style.removeProperty(k);
    else target.style.setProperty(k.startsWith('--') ? k : `--kx-${k}`, String(val));
  }
  syncTheme();
}

// Canvas layers: front covers the viewport; back sits inside a component behind its control.
// The front layer is one fixed canvas over the whole page. A component can also have a back layer: a canvas inside it, behind the control.
// Effects are placed in page coordinates, so they scroll with their control.
let g = null, dpr = 1;
const front = { c: null, g: null, live: [], dirty: false }, layers = [front];
function ensureFront() {
  if (front.c || !document.body) return;
  front.c = Object.assign(document.createElement('canvas'), { className: 'kinetix-fx' }); front.c.setAttribute('aria-hidden', 'true');
  document.body.append(front.c); front.g = front.c.getContext('2d'); size();
}
function size() { dpr = Math.min(2.5, devicePixelRatio || 1); if (front.c) { front.c.width = innerWidth * dpr; front.c.height = innerHeight * dpr; } }
addEventListener('resize', size);
function backLayer(canvas) { const L = { c: canvas, g: canvas.getContext('2d'), live: [], dirty: false }; layers.push(L); return L; }
const add = (life, draw, L) => { const p = { t: 0, life, draw }; if (!calm && api.fx) { L = L || front; if (L === front) ensureFront(); else L.c.style.display = 'block'; L.live.push(p); start(); } return p; };
// an effect with no end: it draws every frame until its handle is marked dead. layer puts it on a component's back layer.
const persist = (draw, layer) => add(Infinity, draw, layer);
function tick(dt) {
  for (const L of layers) {
    if (!L.c || (!L.live.length && !L.dirty)) continue;
    let ox = scrollX, oy = scrollY;
    if (L !== front) {   // a back layer: keep its pixels matched to where it sits
      if (!L.c.isConnected) { L.live = []; L.dirty = false; continue; }
      const r = L.c.getBoundingClientRect(), w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
      if (L.c.width !== w) L.c.width = w; if (L.c.height !== h) L.c.height = h; ox += r.left; oy += r.top;
    }
    g = L.g; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, L.c.width / dpr, L.c.height / dpr);
    g.translate(-ox, -oy); g.lineJoin = g.lineCap = 'round';
    L.live = L.live.filter((p) => !p.dead && (p.t += dt) < p.life);
    for (const p of L.live) { g.save(); p.draw(p.t / p.life, p.t, dt); g.restore(); }
    L.dirty = L.live.length > 0;
    if (L !== front && !L.dirty) L.c.style.display = 'none';
  }
}

// Shared animation clock so look.mjs can step timers and frames deterministically.
// One loop for every component. later() runs on this clock, not on setTimeout, so a film can step it a frame at a time.
let now = 0, last = 0, running = false;
const frames = new Set(), timers = [];
const later = (ms, f) => { timers.push({ at: now + ms / 1000, f }); start(); };
function advance(dt) {
  now += dt;
  const due = timers.filter((q) => q.at <= now).sort((a, b) => a.at - b.at); if (due.length) for (const q of due) timers.splice(timers.indexOf(q), 1);
  for (const q of due) q.f();
  for (const f of frames) f(dt);
  tick(dt);
}
function loop(ms) {
  if (!running) return;
  const dt = clamp((ms - last) / 1000, 0, 0.034); last = ms;   // a frame's timestamp can be earlier than the moment the loop started
  if (!api.paused) advance(dt);
  if (!frames.size && !timers.length && layers.every((L) => !L.live.length && !L.dirty)) { running = false; return; }
  requestAnimationFrame(loop);
}
function start() { if (running) return; running = true; last = performance.now(); requestAnimationFrame(loop); }

// Directional burst effects
// speed lines: strokes that shoot out one way and thin away
function lines(x, y, { n = 7, dir = Math.PI, len = 46, spread = 26, life = 0.3, layer } = {}) {
  for (let i = 0; i < n; i++) { const o = rnd(-spread, spread), l = len * rnd(0.5, 1.3), d = rnd(0, 0.25), w = rnd(1, 2.6); add(life, (k) => { const kk = clamp((k - d) / (1 - d)), a = out(kk), b = inn(kk), px = x - Math.sin(dir) * o, py = y + Math.cos(dir) * o; g.strokeStyle = P.line; g.lineWidth = w * (1 - b); g.beginPath(); g.moveTo(px + Math.cos(dir) * l * b * 1.4, py + Math.sin(dir) * l * b * 1.4); g.lineTo(px + Math.cos(dir) * l * (0.2 + a * 1.2), py + Math.sin(dir) * l * (0.2 + a * 1.2)); if (kk > 0) g.stroke(); }, layer); }
}
// accent ticks: little wedges that point at something and fly off it
function ticks(x, y, { n = 3, r = 14, len = 8, dir = -0.9, life = 0.32, fan = 0.38, layer } = {}) {
  add(life, (k) => { const a = out(clamp(k / 0.5)), b = inn(clamp((k - 0.4) / 0.6)); g.save(); g.fillStyle = P.accent; g.beginPath();
    for (let i = 0; i < n; i++) { const an = dir + (i - (n - 1) / 2) * fan, r0 = r + len * b * 1.2, r1 = r + len * a * 1.2, hw = 0.05 + 1.6 / (r1 + 8); if (r1 - r0 < 0.6) continue; g.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); g.lineTo(x + Math.cos(an - hw) * r1, y + Math.sin(an - hw) * r1); g.lineTo(x + Math.cos(an + hw) * r1, y + Math.sin(an + hw) * r1); g.closePath(); }
    g.fill(); g.restore(); }, layer);
}

// Precision HUD telemetry effects
function pulseRing(x, y, { r0 = 14, r1 = 64, life = 0.34, w = 1.5, col, layer } = {}) {
  add(life, (k) => {
    const s = out(k), r = lerp(r0, r1, s), lw = w * (1 - k);
    if (lw <= 0.15) return;
    g.strokeStyle = col || P.accent; g.lineWidth = lw; g.globalAlpha = 0.75 * (1 - k);
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke();
  }, layer);
}
function gridPing(x, y, { rx = 44, ry = 10, life = 0.34, w = 1.5, col, layer } = {}) {
  add(life, (k) => {
    const s = out(k), lw = w * (1 - k);
    if (lw <= 0.15) return;
    g.strokeStyle = col || P.line; g.lineWidth = lw; g.globalAlpha = 0.75 * (1 - k);
    g.beginPath(); g.ellipse(x, y, rx * (0.35 + s * 0.9), ry * (0.35 + s * 0.9), 0, 0, TAU); g.stroke();
  }, layer);
}
function hudLock(x, y, { w = 120, h = 40, pad = 8, len = 10, life = 0.32, col, layer } = {}) {
  add(life, (k) => {
    const snap = out(clamp(k / 0.45)), fade = 1 - inn(clamp((k - 0.55) / 0.45));
    const p = pad * (1.5 - 0.5 * snap), hw = w / 2 + p, hh = h / 2 + p, L = Math.min(len, hw * 0.45, hh * 0.65);
    g.strokeStyle = col || P.accent; g.lineWidth = 1.5; g.lineCap = 'square'; g.lineJoin = 'miter'; g.globalAlpha = 0.9 * fade;
    g.beginPath();
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const cx = x + sx * hw, cy = y + sy * hh;
      g.moveTo(cx - sx * L, cy); g.lineTo(cx, cy); g.lineTo(cx, cy - sy * L);
    }
    g.stroke();
  }, layer);
}
function scanSweep(x, y, { w = 120, h = 44, dir = 1, life = 0.36, col, layer } = {}) {
  add(life, (k) => {
    const u = out(k), sx = x + dir * lerp(-w * 0.55, w * 0.55, u), fade = Math.sin(k * Math.PI);
    g.save(); g.beginPath(); g.rect(x - w / 2, y - h / 2, w, h); g.clip();
    g.globalAlpha = 0.32 * fade; g.fillStyle = col || P.accent;
    g.fillRect(sx - dir * 14, y - h / 2, dir * 14, h);
    g.globalAlpha = 0.9 * fade; g.strokeStyle = col || P.accent; g.lineWidth = 2.2;
    g.beginPath(); g.moveTo(sx, y - h / 2); g.lineTo(sx, y + h / 2); g.stroke();
    g.restore();
  }, layer);
}
function dataSparks(x, y, { n = 8, speed = 220, size = 5, life = 0.65, dir = -Math.PI / 2, arc = Math.PI, grav = 260, layer } = {}) {
  for (let i = 0; i < n; i++) {
    const a = dir + rnd(-arc, arc) / 2, v = speed * rnd(0.55, 1.15), s = size * rnd(0.65, 1.3), spin = rnd(-6, 6), dur = life * rnd(0.7, 1);
    add(dur, (k, t) => {
      const px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + grav * t * t, sc = s * (1 - inn(clamp((k - 0.55) / 0.45)));
      if (sc < 0.4) return;
      g.translate(px, py); g.rotate(spin * t + a);
      const p = new Path2D(); p.moveTo(0, -sc * 1.2); p.lineTo(sc * 0.85, 0); p.lineTo(0, sc * 1.2); p.lineTo(-sc * 0.85, 0); p.closePath();
      g.fillStyle = P.fill; g.fill(p); g.strokeStyle = P.line; g.lineWidth = 1.8; g.stroke(p);
    }, layer);
  }
}
function arcTrace(x, y, { r = 28, a0 = -0.8, sweep = 1.8, life = 0.36, w = 3, col, layer } = {}) {
  add(life, (k) => {
    const head = out(clamp(k / 0.5)), tail = inn(clamp((k - 0.25) / 0.75));
    if (head - tail < 0.02) return;
    g.strokeStyle = col || P.accent; g.lineWidth = w * (1 - k * 0.4); g.lineCap = 'butt';
    g.beginPath(); g.arc(x, y, r, a0 + sweep * tail, a0 + sweep * head); g.stroke();
  }, layer);
}
function nodeGlint(x, y, { r = 8, life = 0.36, col, layer } = {}) {
  add(life, (k) => {
    const s = r * Math.sin(k * Math.PI) ** 0.65;
    if (s < 0.5) return;
    g.translate(x, y); g.strokeStyle = col || P.accent; g.lineWidth = 1.5; g.lineCap = 'square';
    g.beginPath(); g.moveTo(-s, 0); g.lineTo(s, 0); g.moveTo(0, -s); g.lineTo(0, s); g.stroke();
    g.fillStyle = P.fill; g.beginPath(); g.arc(0, 0, s * 0.26, 0, TAU); g.fill(); g.stroke();
  }, layer);
}

// Component helpers
const at = (el, fx = 0.5, fy = 0.5) => { const b = el.getBoundingClientRect(); return { x: b.left + scrollX + b.width * fx, y: b.top + scrollY + b.height * fy, w: b.width, h: b.height }; };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// a press: squash flat while held, overshoot on release. Call step(dt) every frame.
function squashy(el, { low = 0.82, k = 520, d = 15, wide = 0.55 } = {}) {
  const s = new Spring(1, k, d), pop = new Spring(1, 300, 12), tilt = new Spring(0, 260, 10);
  el.addEventListener('pointerdown', () => { if (!el.disabled) s.to = low; });
  for (const e of ['pointerup', 'pointerleave', 'pointercancel', 'blur']) el.addEventListener(e, () => { s.to = 1; });
  return { s, pop, tilt, step(dt) { const y = s.step(dt), p = pop.step(dt), r = tilt.step(dt), still = Math.abs(y - 1) < 0.001 && Math.abs(s.v) < 0.01 && Math.abs(p - 1) < 0.001 && Math.abs(r) < 0.02;
    el.style.transform = still ? '' : `rotate(${r}deg) scale(${(1 + (1 - y) * wide) * p}, ${y * p})`; } };
}
const BASE_CSS = `:host{display:inline-block;position:relative;isolation:isolate;vertical-align:middle;color:var(--kx-ink);font:500 14px/1.45 var(--kx-font);-webkit-tap-highlight-color:transparent}
:host([hidden]){display:none}*{box-sizing:border-box}button,input,textarea,select{font:inherit;color:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
button{cursor:pointer}button:disabled{cursor:not-allowed}
@media (hover:none) and (pointer:coarse){input,textarea,select{font-size:16px}}
:focus-visible{outline:2px solid var(--kx-acc);outline-offset:2px}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
canvas.back{display:none;position:absolute;left:-160px;top:-160px;width:calc(100% + 320px);height:calc(100% + 320px);pointer-events:none;z-index:-1}`;
// The base for every component: a shadow root built on first connect, one frame callback on the shared clock while it is on the page.
class Base extends HTMLElement {
  constructor() { super(); this.root = this.attachShadow({ mode: 'open', delegatesFocus: !!this.constructor.delegates }); if (this.constructor.formAssociated) this.internals = this.attachInternals(); }
  connectedCallback() {
    // a component built from its <option>s waits until the parser has read them
    if (!this.ready && this.constructor.fromChildren && document.readyState === 'loading') { if (!this.waiting) { this.waiting = true; document.addEventListener('DOMContentLoaded', () => { this.waiting = false; if (this.isConnected) this.connectedCallback(); }, { once: true }); } return; }
    if (!this.ready) { this.ready = true; this.root.innerHTML = `<style>${BASE_CSS}${this.constructor.css || ''}</style>${this.render()}`; this.setup(); }
    this.tickFn ||= (dt) => this.frame(dt); frames.add(this.tickFn); start();
  }
  disconnectedCallback() { frames.delete(this.tickFn); }
  $(s) { return this.root.querySelector(s); }
  $$(s) { return [...this.root.querySelectorAll(s)]; }
  render() { return ''; } setup() {} frame() {}
  backLayer() { const c = document.createElement('canvas'); c.className = 'back'; c.setAttribute('aria-hidden', 'true'); this.root.prepend(c); return backLayer(c); }
  emit(type, detail) { this.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true, detail })); }
}
const define = (tag, cls) => { if (!customElements.get(tag)) customElements.define(tag, cls); };

const api = window.KinetixFX = {
  version: 1, paused: false, fx: true,
  get P() { return P; }, get calm() { return calm; }, get now() { return now; },
  themes, syncTheme, setTheme,
  TAU, clamp, lerp, rnd, Spring,
  advance, later, persist, get g() { return g; },
  lines, ticks, pulseRing, gridPing, hudLock, scanSweep, dataSparks, arcTrace, nodeGlint,
  at, esc, squashy, Base, define,
};
syncTheme();
new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme', 'data-kx-fx', 'style'] });
})();
// <<< kinetix core

if (typeof window !== 'undefined' && window.KinetixFX) component(window.KinetixFX);
})();
