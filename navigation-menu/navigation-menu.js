// Kinetix Navigation Menu: site navigation bar with shared morphing spring viewport, hover intent, and HUD lock.
// One file, no dependencies. Load it with a script tag and nest <div data-nav="Title"><a href="..." data-desc="...">Link</a></div> or direct <a> links.
// Supports data-cols="2", hover/focus/tap, ArrowLeft/ArrowRight/Escape, and kinetix:navigate.
(() => {
function component(fx) {
const { Spring, clamp, lerp, later, at, esc, hudLock, nodeGlint } = fx;
let count = 0;

class KinetixNavigationMenu extends fx.Base {
  static fromChildren = true;
  static observedAttributes = ['label', 'open-delay', 'close-delay'];
  static css = `
    :host { display: inline-block; max-width: 100%; }
    :host([data-open]) { z-index: 2147481000; }
    .anchor { position: fixed; top: 0; left: 0; width: 0; height: 0; pointer-events: none; }
    nav { display: inline-flex; max-width: 100%; }
    .list {
      display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px; max-width: 100%;
      margin: 0; padding: 3px; list-style: none;
      border: var(--kx-bw) solid var(--kx-line); border-radius: var(--kx-r);
      background: var(--kx-card); color: var(--kx-ink); box-shadow: var(--kx-sh);
    }
    .trig, .top-link {
      display: inline-flex; align-items: center; gap: 5px; height: 32px; padding: 0 11px;
      border: 0; border-radius: 6px; background: transparent; color: var(--kx-ink);
      font: 600 13.5px/1 var(--kx-font);
      text-decoration: none; cursor: pointer; user-select: none; -webkit-user-select: none;
      transition: background .12s, color .12s;
    }
    @media (hover: hover) and (pointer: fine) { .trig:hover, .top-link:hover { background: var(--kx-track); } }
    .trig[aria-expanded="true"] { background: var(--kx-pri); color: var(--kx-on-pri); }
    .trig:focus-visible, .top-link:focus-visible { outline: 2px solid var(--kx-acc); outline-offset: 1px; }
    .chev { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: transform .18s; }
    .trig[aria-expanded="true"] .chev { transform: rotate(180deg); }
    .vp {
      position: fixed; top: 0; left: 0; z-index: 2147481000; overflow: hidden;
      border: var(--kx-bw) solid var(--kx-line); border-radius: var(--kx-r);
      background: var(--kx-card); color: var(--kx-ink); box-shadow: var(--kx-sh);
      visibility: hidden; pointer-events: none; opacity: 0;
      transform-origin: 50% 0%; will-change: transform, opacity, width, height;
    }
    .vp.vis { visibility: visible; pointer-events: auto; }
    .panel { padding: 10px; display: grid; gap: 6px; will-change: transform, opacity; }
    .panel[data-cols="2"] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    @media (max-width: 480px) { .panel[data-cols="2"] { grid-template-columns: 1fr; } }
    .link {
      display: grid; gap: 2px; padding: 8px 10px; border-radius: 6px;
      color: var(--kx-ink); text-decoration: none; transition: background .12s;
    }
    @media (hover: hover) and (pointer: fine) { .link:hover { background: var(--kx-track); } }
    .link:focus-visible { background: var(--kx-track); outline: 2px solid var(--kx-acc); outline-offset: -2px; }
    .link strong { font: 600 13.5px/1.25 var(--kx-font); }
    .link span { font: 500 12px/1.35 var(--kx-font); color: var(--kx-dim); }`;

  get openDelay() { return Math.max(0, +(this.getAttribute('open-delay') ?? 110) || 0); }
  get closeDelay() { return Math.max(0, +(this.getAttribute('close-delay') ?? 180) || 0); }
  get activeIndex() { return this._activeIdx; }

  readItems() {
    const items = [];
    for (const ch of this.children) {
      if (ch.hasAttribute('data-nav')) {
        const links = [...ch.querySelectorAll('a')].map((a) => ({
          href: a.getAttribute('href') || '#',
          label: a.textContent.trim(),
          desc: a.getAttribute('data-desc') || '',
        }));
        items.push({
          kind: 'menu',
          title: ch.getAttribute('data-nav') || 'Menu',
          cols: +(ch.getAttribute('data-cols') || 1) === 2 ? 2 : 1,
          links,
        });
      } else if (ch.tagName === 'A') {
        items.push({
          kind: 'link',
          title: ch.textContent.trim(),
          href: ch.getAttribute('href') || '#',
        });
      }
    }
    if (!items.length) {
      items.push(
        { kind: 'menu', title: 'Components', cols: 2, links: [
          { href: '#button', label: 'Button', desc: 'Tactile spring press with HUD lock.' },
          { href: '#dialog', label: 'Dialog', desc: 'Modal and alert dialog with focus trap.' },
        ] },
        { kind: 'menu', title: 'Guides', cols: 1, links: [
          { href: '#install', label: 'Installation', desc: 'Drop-in single-file script setup.' },
        ] },
        { kind: 'link', title: 'Docs', href: '#docs' }
      );
    }
    return items;
  }

  attributeChangedCallback(name, _, v) {
    if (this.nav && name === 'label') this.nav.setAttribute('aria-label', v || 'Main navigation');
  }

  render() {
    const id = ++count;
    const lbl = esc(this.getAttribute('label') || 'Main navigation');
    return `<span class="anchor" aria-hidden="true"></span>
      <nav aria-label="${lbl}" part="nav"><ul class="list" part="list"></ul></nav>
      <div class="vp" id="kx-nav-vp-${id}" part="viewport"><div class="panel"></div></div>
      <slot hidden></slot>`;
  }

  buildBar() {
    this.items = this.readItems();
    const chev = '<svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6"/></svg>';
    this.list.innerHTML = this.items.map((it, i) => it.kind === 'menu'
      ? `<li><button class="trig" type="button" data-idx="${i}" aria-expanded="false" aria-controls="${this.vp.id}">${esc(it.title)}${chev}</button></li>`
      : `<li><a class="top-link" href="${esc(it.href)}" data-idx="${i}">${esc(it.title)}</a></li>`
    ).join('');
    this.topEls = [...this.list.querySelectorAll('.trig, .top-link')];
  }

  cancelTimers() {
    if (this._openT) { this._openT.dead = true; this._openT = null; }
    if (this._closeT) { this._closeT.dead = true; this._closeT = null; }
  }

  scheduleOpen(idx, by = 'hover') {
    if (this._closeT) { this._closeT.dead = true; this._closeT = null; }
    if (this._activeIdx === idx) return;
    if (this._openT) { this._openT.dead = true; this._openT = null; }
    const delay = this._activeIdx >= 0 ? 40 : this.openDelay;
    this._openT = later(delay, () => { this._openT = null; this.openMenu(idx, by); });
  }

  scheduleClose() {
    if (this._openT) { this._openT.dead = true; this._openT = null; }
    if (this._activeIdx < 0 || this._closeT || this._openedBy === 'tap') return;
    this._closeT = later(this.closeDelay, () => { this._closeT = null; this.closeMenu(); });
  }

  openMenu(idx, by = 'hover') {
    const it = this.items[idx];
    if (!it || it.kind !== 'menu') return;
    const prev = this._activeIdx;
    const wasOpen = prev >= 0;
    this._activeIdx = idx;
    this._openedBy = by;
    this.toggleAttribute('data-open', true);
    this.topEls.forEach((el, i) => {
      if (el.classList.contains('trig')) el.setAttribute('aria-expanded', String(i === idx));
    });

    this.panel.setAttribute('data-cols', String(it.cols));
    this.panel.innerHTML = it.links.map((l) =>
      `<a class="link" href="${esc(l.href)}" data-label="${esc(l.label)}"><strong>${esc(l.label)}</strong>${l.desc ? `<span>${esc(l.desc)}</span>` : ''}</a>`
    ).join('');

    const targetW = Math.min(innerWidth - 16, (it.cols === 2 ? 420 : 250) + 3);
    this.panel.style.width = (targetW - 3) + 'px';
    const targetH = Math.max(60, this.panel.scrollHeight + 3);

    const barRect = this.list.getBoundingClientRect();
    const trigRect = this.topEls[idx].getBoundingClientRect();
    const cb = this.anchor.getBoundingClientRect();
    const left = clamp(trigRect.left, 8, Math.max(8, innerWidth - targetW - 8));
    const top = Math.min(innerHeight - targetH - 8, barRect.bottom + 8);

    this.vx.to = left - cb.left;
    this.vy.to = top - cb.top;
    this.vw.to = targetW;
    this.vh.to = targetH;
    if (!wasOpen) {
      this.vx.x = this.vx.to; this.vx.v = 0;
      this.vy.x = this.vy.to; this.vy.v = 0;
      this.vw.x = targetW; this.vw.v = 0;
      this.vh.x = targetH; this.vh.v = 0;
      this.slideX.x = 0; this.slideX.v = 0;
    } else {
      this.slideX.x = idx > prev ? 22 : -22;
      this.slideX.to = 0;
    }

    this.vp.classList.add('vis');
    this.ms.to = 1;
    this.ms.d = 28;
    if (!wasOpen) this.emit('kinetix:open', { index: idx, title: it.title });

    later(65, () => {
      if (this._activeIdx !== idx) return;
      const c = at(this.vp);
      hudLock(c.x, c.y, { w: c.w, h: c.h, pad: 4, len: 8, life: 0.26 });
    });
  }

  closeMenu(restoreFocus = false) {
    if (this._activeIdx < 0) return;
    const prev = this._activeIdx;
    this._activeIdx = -1;
    this._openedBy = '';
    this.toggleAttribute('data-open', false);
    this.topEls.forEach((el) => {
      if (el.classList.contains('trig')) el.setAttribute('aria-expanded', 'false');
    });
    this.ms.to = 0;
    this.ms.d = 34;
    this.emit('kinetix:close', { index: prev });
    if (restoreFocus && this.topEls[prev]) this.topEls[prev].focus({ preventScroll: true });
  }

  setup() {
    this.anchor = this.$('.anchor');
    this.nav = this.$('nav');
    this.list = this.$('.list');
    this.vp = this.$('.vp');
    this.panel = this.$('.panel');
    this._activeIdx = -1;
    this._openedBy = '';
    this._openT = null;
    this._closeT = null;

    this.ms = new Spring(0, 500, 30);
    this.vx = new Spring(0, 380, 28);
    this.vy = new Spring(0, 380, 28);
    this.vw = new Spring(250, 380, 28);
    this.vh = new Spring(120, 380, 28);
    this.slideX = new Spring(0, 420, 30);

    this.buildBar();

    this.list.addEventListener('pointerdown', (e) => { this._lastPtr = e.pointerType; });
    this.list.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      const t = e.target.closest('.trig');
      if (t) this.scheduleOpen(+t.dataset.idx, 'hover');
      else if (e.target.closest('.top-link')) this.scheduleClose();
    }, true);
    this.list.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'touch') this.scheduleClose();
    });

    this.list.addEventListener('click', (e) => {
      const t = e.target.closest('.trig');
      if (t) {
        const idx = +t.dataset.idx;
        this.cancelTimers();
        if (this._activeIdx === idx && this._openedBy === 'tap') this.closeMenu(false);
        else this.openMenu(idx, 'tap');
        return;
      }
      const a = e.target.closest('.top-link');
      if (a) {
        const c = at(a);
        nodeGlint(c.x + c.w * 0.4, c.y, { r: 6, life: 0.26 });
        this.emit('kinetix:navigate', { href: a.getAttribute('href'), label: a.textContent.trim() });
        this.closeMenu(false);
      }
    });

    this.list.addEventListener('keydown', (e) => {
      const cur = e.target.closest('.trig, .top-link');
      if (!cur) return;
      const idx = +cur.dataset.idx, n = this.topEls.length;
      if (e.key === 'ArrowRight') { e.preventDefault(); this.topEls[(idx + 1) % n].focus(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); this.topEls[(idx - 1 + n) % n].focus(); }
      else if (e.key === 'ArrowDown' && cur.classList.contains('trig')) {
        e.preventDefault();
        this.openMenu(idx, 'tap');
        this.panel.querySelector('.link')?.focus();
      } else if (e.key === 'Escape' && this._activeIdx >= 0) {
        e.preventDefault();
        this.closeMenu(true);
      }
    });

    this.vp.addEventListener('pointerenter', () => { if (this._closeT) { this._closeT.dead = true; this._closeT = null; } });
    this.vp.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') this.scheduleClose(); });
    this.vp.addEventListener('click', (e) => {
      const a = e.target.closest('.link');
      if (!a) return;
      const c = at(a);
      nodeGlint(c.x + c.w * 0.42, c.y, { r: 6, life: 0.28 });
      this.emit('kinetix:navigate', { href: a.getAttribute('href'), label: a.dataset.label });
      this.closeMenu(false);
    });
    this.vp.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); this.closeMenu(true); }
    });

    this._onDocDown = (e) => {
      if (this._activeIdx >= 0 && !e.composedPath().includes(this)) {
        this.cancelTimers();
        this.closeMenu(false);
      }
    };
    this._onReposition = () => {
      if (this._activeIdx >= 0) this.openMenu(this._activeIdx, this._openedBy || 'tap');
    };
    window.addEventListener('pointerdown', this._onDocDown);
    window.addEventListener('resize', this._onReposition);
    window.addEventListener('scroll', this._onReposition, true);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.cancelTimers();
    window.removeEventListener('pointerdown', this._onDocDown);
    window.removeEventListener('resize', this._onReposition);
    window.removeEventListener('scroll', this._onReposition, true);
  }

  frame(dt) {
    const m = clamp(this.ms.step(dt), 0, 1.04);
    const x = this.vx.step(dt), y = this.vy.step(dt);
    const w = this.vw.step(dt), h = this.vh.step(dt);
    const sx = this.slideX.step(dt);
    const vis = m > 0.02;
    this.vp.classList.toggle('vis', vis);
    this.vp.style.left = x.toFixed(1) + 'px';
    this.vp.style.top = y.toFixed(1) + 'px';
    this.vp.style.width = Math.max(0, w).toFixed(1) + 'px';
    this.vp.style.height = Math.max(0, h).toFixed(1) + 'px';
    this.vp.style.opacity = clamp(m * 1.8, 0, 1).toFixed(3);
    this.vp.style.transform = `translateY(${lerp(-4, 0, m).toFixed(1)}px) scale(${lerp(0.95, 1, m).toFixed(4)})`;
    this.panel.style.transform = Math.abs(sx) < 0.1 ? '' : `translateX(${sx.toFixed(1)}px)`;
  }
}
fx.define('kinetix-navigation-menu', KinetixNavigationMenu);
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
