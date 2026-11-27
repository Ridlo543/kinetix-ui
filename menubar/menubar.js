// Kinetix Menubar: desktop-grade horizontal menu bar with spring dropdowns, hover-switch, checkbox/radio items, and HUD lock.
// One file, no dependencies. Load it with a script tag and nest <menu label="File"> or <optgroup label="File"> with <option>/<hr> items.
// Supports ArrowLeft/ArrowRight menu switching, ArrowUp/ArrowDown item nav, shortcuts, destructive variant, and kinetix:select.
(() => {
function component(fx) {
const { Spring, clamp, lerp, later, at, esc, hudLock, nodeGlint } = fx;
let count = 0;

class KinetixMenubar extends fx.Base {
  static fromChildren = true;
  static observedAttributes = ['disabled', 'label'];
  static css = `
    :host { display: inline-block; max-width: 100%; }
    :host([data-open]) { z-index: 2147481000; }
    .anchor { position: fixed; top: 0; left: 0; width: 0; height: 0; pointer-events: none; }
    .bar {
      display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px; max-width: 100%;
      min-height: var(--kx-h, 40px); padding: 3px;
      border: var(--kx-bw) solid var(--kx-line); border-radius: var(--kx-r);
      background: var(--kx-card); color: var(--kx-ink); box-shadow: var(--kx-sh);
    }
    :host([disabled]) .bar { opacity: .5; pointer-events: none; }
    .trig {
      height: 32px; padding: 0 11px; border: 0; border-radius: 6px;
      background: transparent; color: var(--kx-ink);
      font: 600 13.5px/1 var(--kx-font);
      cursor: pointer; user-select: none; -webkit-user-select: none; transition: background .12s, color .12s;
    }
    @media (hover: hover) and (pointer: fine) { .trig:hover:not(:disabled) { background: var(--kx-track); } }
    .trig[aria-expanded="true"] { background: var(--kx-pri); color: var(--kx-on-pri); }
    .trig:focus-visible { outline: 2px solid var(--kx-acc); outline-offset: 1px; }
    .menu {
      position: fixed; top: 0; left: 0; z-index: 2147481000; min-width: 196px; max-height: 300px;
      overflow-y: auto; overscroll-behavior: contain; padding: 4px;
      border: var(--kx-bw) solid var(--kx-line); border-radius: var(--kx-r);
      background: var(--kx-card); color: var(--kx-ink); box-shadow: var(--kx-sh);
      visibility: hidden; pointer-events: none; opacity: 0; will-change: transform, opacity; outline: none;
    }
    .menu.vis { visibility: visible; pointer-events: auto; }
    .grp { padding: 6px 10px 3px; font: 700 11px/1.2 var(--kx-mono); letter-spacing: .06em; text-transform: uppercase; color: var(--kx-dim); }
    .sep { height: 1px; margin: 4px 6px; background: var(--kx-track); }
    .item {
      position: relative; display: flex; align-items: center; gap: 8px; width: 100%; padding: 7px 10px;
      border: 0; border-radius: 6px; background: transparent; color: var(--kx-ink);
      font: 500 13.5px/1.35 var(--kx-font);
      text-align: left; cursor: pointer; user-select: none;
    }
    .item[data-inset="true"] { padding-left: 28px; }
    .item[data-active="true"] { background: var(--kx-track); }
    .item[data-variant="destructive"] { color: var(--kx-danger, #dc2626); }
    .item[data-variant="destructive"][data-active="true"] { background: color-mix(in srgb, var(--kx-danger, #dc2626) 12%, transparent); }
    .item[aria-disabled="true"] { opacity: .42; cursor: not-allowed; }
    .ind { position: absolute; left: 8px; display: grid; place-items: center; width: 14px; height: 14px; pointer-events: none; }
    .ind svg { width: 13px; height: 13px; fill: none; stroke: var(--kx-acc); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; opacity: 0; }
    .ind .rdot { width: 6px; height: 6px; border-radius: 50%; background: var(--kx-acc); opacity: 0; }
    .item[aria-checked="true"] .ind svg, .item[aria-checked="true"] .ind .rdot { opacity: 1; }
    .lbl { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .kbd { margin-left: auto; padding-left: 12px; font: 600 11px/1 var(--kx-mono); letter-spacing: .04em; color: var(--kx-dim); }`;

  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(v) { this.toggleAttribute('disabled', !!v); }
  get openIndex() { return this._openIdx; }

  readMenus() {
    const menus = [];
    const parseContainer = (container, title) => {
      const items = [];
      let hasCheckOrRadio = false;
      const pushOpt = (o, grpName) => {
        const kind = o.getAttribute('type') === 'checkbox' ? 'checkbox' : o.getAttribute('type') === 'radio' ? 'radio' : 'item';
        if (kind !== 'item') hasCheckOrRadio = true;
        const v = o.hasAttribute('value') ? o.getAttribute('value') : o.textContent.trim();
        items.push({
          kind, el: o, v, t: o.textContent.trim(),
          shortcut: o.getAttribute('shortcut') || '',
          variant: o.getAttribute('variant') === 'destructive' ? 'destructive' : 'default',
          checked: o.hasAttribute('checked'),
          disabled: o.disabled || o.hasAttribute('disabled'),
          keepOpen: o.hasAttribute('keep-open'),
          group: o.getAttribute('name') || grpName || title,
        });
      };
      for (const ch of container.children) {
        if (ch.tagName === 'HR') items.push({ kind: 'sep' });
        else if (ch.tagName === 'OPTION') pushOpt(ch, title);
        else if (ch.tagName === 'OPTGROUP') {
          if (items.length && items[items.length - 1].kind !== 'sep') items.push({ kind: 'sep' });
          if (ch.label) items.push({ kind: 'grp', t: ch.label });
          for (const o of ch.querySelectorAll('option')) pushOpt(o, ch.label || title);
        }
      }
      return { title, items, hasCheckOrRadio };
    };

    for (const ch of this.children) {
      if (ch.tagName === 'MENU' || ch.tagName === 'OPTGROUP') {
        const title = ch.getAttribute('label') || 'Menu';
        menus.push(parseContainer(ch, title));
      }
    }
    if (!menus.length) {
      menus.push(
        { title: 'File', hasCheckOrRadio: false, items: [{ kind: 'item', v: 'new', t: 'New Tab', shortcut: '⌘N', variant: 'default', disabled: false }, { kind: 'item', v: 'open', t: 'Open...', shortcut: '⌘O', variant: 'default', disabled: false }] },
        { title: 'Edit', hasCheckOrRadio: false, items: [{ kind: 'item', v: 'undo', t: 'Undo', shortcut: '⌘Z', variant: 'default', disabled: false }, { kind: 'item', v: 'redo', t: 'Redo', shortcut: '⇧⌘Z', variant: 'default', disabled: false }] },
        { title: 'View', hasCheckOrRadio: true, items: [{ kind: 'checkbox', v: 'grid', t: 'Show Grid', checked: true, keepOpen: true, variant: 'default', disabled: false }] }
      );
    }
    return menus;
  }

  attributeChangedCallback(name, _, v) {
    if (!this.bar) return;
    if (name === 'label') this.bar.setAttribute('aria-label', v || 'Menu bar');
    else if (name === 'disabled' && this.disabled) this.closeMenu();
  }

  render() {
    const id = ++count;
    const lbl = esc(this.getAttribute('label') || 'Menu bar');
    return `<span class="anchor" aria-hidden="true"></span>
      <div class="bar" role="menubar" aria-label="${lbl}" part="bar"></div>
      <div class="menu" id="kx-mb-menu-${id}" role="menu" part="content" tabindex="-1"></div>
      <slot hidden></slot>`;
  }

  buildBar() {
    this.menus = this.readMenus();
    this.bar.innerHTML = this.menus.map((m, i) =>
      `<button class="trig" type="button" role="menuitem" aria-haspopup="menu" aria-expanded="false" data-midx="${i}" tabindex="${i === 0 ? 0 : -1}">${esc(m.title)}</button>`
    ).join('');
    this.trigs = [...this.bar.querySelectorAll('.trig')];
  }

  buildMenu(idx) {
    const m = this.menus[idx];
    if (!m) return;
    this.itemMeta = [];
    let itemIdx = 0;
    this.menu.setAttribute('aria-label', m.title);
    this.menu.innerHTML = m.items.map((it) => {
      if (it.kind === 'sep') return '<div class="sep" role="separator"></div>';
      if (it.kind === 'grp') return `<div class="grp" role="presentation">${esc(it.t)}</div>`;
      const i = itemIdx++;
      this.itemMeta.push(it);
      const role = it.kind === 'checkbox' ? 'menuitemcheckbox' : it.kind === 'radio' ? 'menuitemradio' : 'menuitem';
      const ind = it.kind === 'checkbox'
        ? '<span class="ind" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 8.5l3.2 3.2L13 4.5"/></svg></span>'
        : it.kind === 'radio'
          ? '<span class="ind" aria-hidden="true"><span class="rdot"></span></span>'
          : '';
      const kbd = it.shortcut ? `<span class="kbd">${esc(it.shortcut)}</span>` : '';
      return `<button class="item" type="button" role="${role}" data-idx="${i}" data-inset="${m.hasCheckOrRadio}" data-variant="${it.variant}"${it.kind !== 'item' ? ` aria-checked="${it.checked}"` : ''}${it.disabled ? ' aria-disabled="true"' : ''} tabindex="-1">${ind}<span class="lbl">${esc(it.t)}</span>${kbd}</button>`;
    }).join('');
    this.itemEls = [...this.menu.querySelectorAll('.item')];
    this.activeIdx = -1;
  }

  setActive(idx) {
    this.activeIdx = idx;
    this.itemEls.forEach((el, i) => el.setAttribute('data-active', String(i === idx)));
    if (idx >= 0 && this.itemEls[idx]) this.itemEls[idx].scrollIntoView({ block: 'nearest' });
  }

  moveActive(dir) {
    const n = this.itemEls.length;
    if (!n) return;
    let i = this.activeIdx;
    for (let step = 0; step < n; step++) {
      i = (i + dir + n) % n;
      if (!this.itemMeta[i].disabled) { this.setActive(i); return; }
    }
  }

  positionMenu(trig) {
    const r = trig.getBoundingClientRect();
    const cb = this.anchor.getBoundingClientRect();
    const mw = Math.max(196, this.menu.offsetWidth || 196);
    const mh = Math.min(300, this.menu.scrollHeight || 180);
    const spaceBelow = innerHeight - r.bottom - 10;
    const spaceAbove = r.top - 10;
    const flip = spaceBelow < mh && spaceAbove > spaceBelow;
    const top = flip ? Math.max(8, r.top - mh - 6) : Math.min(innerHeight - mh - 8, r.bottom + 6);
    const left = clamp(r.left, 8, Math.max(8, innerWidth - mw - 8));
    this.menu.style.left = (left - cb.left).toFixed(1) + 'px';
    this.menu.style.top = (top - cb.top).toFixed(1) + 'px';
    this.menu.style.transformOrigin = flip ? '0% 100%' : '0% 0%';
  }

  openMenu(idx, focusFirst = false) {
    if (this.disabled || idx < 0 || idx >= this.menus.length) return;
    const wasOpen = this._openIdx >= 0;
    this._openIdx = idx;
    this.toggleAttribute('data-open', true);
    this.trigs.forEach((t, i) => {
      t.setAttribute('aria-expanded', String(i === idx));
      t.tabIndex = i === idx ? 0 : -1;
    });
    this.buildMenu(idx);
    this.positionMenu(this.trigs[idx]);
    this.menu.classList.add('vis');
    this.ms.to = 1;
    this.ms.d = 28;
    if (!wasOpen) this.ms.x = 0;
    if (focusFirst) {
      const first = this.itemMeta.findIndex((x) => !x.disabled);
      if (first >= 0) this.setActive(first);
    }
    this.menu.focus({ preventScroll: true });
    later(55, () => {
      if (this._openIdx !== idx) return;
      const c = at(this.menu);
      hudLock(c.x, c.y, { w: c.w, h: c.h, pad: 4, len: 8, life: 0.26 });
    });
  }

  closeMenu(restoreFocus = false) {
    if (this._openIdx < 0) return;
    const prev = this._openIdx;
    this._openIdx = -1;
    this.toggleAttribute('data-open', false);
    this.trigs.forEach((t) => t.setAttribute('aria-expanded', 'false'));
    this.ms.to = 0;
    this.ms.d = 34;
    this.setActive(-1);
    if (restoreFocus && this.trigs[prev]) this.trigs[prev].focus({ preventScroll: true });
  }

  activateItem(idx) {
    const meta = this.itemMeta[idx];
    if (!meta || meta.disabled) return;
    const menuTitle = this.menus[this._openIdx]?.title || '';
    if (meta.kind === 'checkbox') {
      meta.checked = !meta.checked;
      if (meta.el) meta.el.toggleAttribute('checked', meta.checked);
      this.itemEls[idx].setAttribute('aria-checked', String(meta.checked));
    } else if (meta.kind === 'radio') {
      this.itemMeta.forEach((m, i) => {
        if (m.kind === 'radio' && m.group === meta.group) {
          m.checked = i === idx;
          if (m.el) m.el.toggleAttribute('checked', m.checked);
          this.itemEls[i].setAttribute('aria-checked', String(m.checked));
        }
      });
    }
    this._mo?.takeRecords();
    const c = at(this.itemEls[idx]);
    nodeGlint(c.x + c.w * 0.42, c.y, { r: 6, life: 0.28 });
    this.emit('kinetix:select', {
      menu: menuTitle,
      value: meta.v,
      label: meta.t,
      checked: meta.kind === 'item' ? undefined : meta.checked,
      group: meta.kind === 'radio' ? meta.group : undefined,
    });
    if (!meta.keepOpen) this.closeMenu(true);
  }

  setup() {
    this.anchor = this.$('.anchor');
    this.bar = this.$('.bar');
    this.menu = this.$('.menu');
    this.ms = new Spring(0, 520, 30);
    this._openIdx = -1;
    this.itemMeta = [];
    this.itemEls = [];
    this.activeIdx = -1;
    this.buildBar();

    this.bar.addEventListener('click', (e) => {
      const t = e.target.closest('.trig');
      if (!t) return;
      const idx = +t.dataset.midx;
      if (this._openIdx === idx) this.closeMenu(true);
      else this.openMenu(idx, false);
    });

    this.bar.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || this._openIdx < 0) return;
      const t = e.target.closest('.trig');
      if (t && +t.dataset.midx !== this._openIdx) this.openMenu(+t.dataset.midx, false);
    }, true);

    this.bar.addEventListener('keydown', (e) => {
      const t = e.target.closest('.trig');
      if (!t) return;
      const idx = +t.dataset.midx, n = this.trigs.length;
      if (e.key === 'ArrowRight') { e.preventDefault(); const nx = (idx + 1) % n; this.trigs[nx].focus(); this.trigs.forEach((b, i) => b.tabIndex = i === nx ? 0 : -1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); const pv = (idx - 1 + n) % n; this.trigs[pv].focus(); this.trigs.forEach((b, i) => b.tabIndex = i === pv ? 0 : -1); }
      else if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.openMenu(idx, true); }
    });

    this.menu.addEventListener('pointermove', (e) => {
      const it = e.target.closest('.item');
      if (it) {
        const idx = +it.dataset.idx;
        if (!this.itemMeta[idx]?.disabled && idx !== this.activeIdx) this.setActive(idx);
      }
    });
    this.menu.addEventListener('click', (e) => {
      const it = e.target.closest('.item');
      if (it) this.activateItem(+it.dataset.idx);
    });
    this.menu.addEventListener('keydown', (e) => {
      if (this._openIdx < 0) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); this.moveActive(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); this.moveActive(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); this.openMenu((this._openIdx + 1) % this.menus.length, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); this.openMenu((this._openIdx - 1 + this.menus.length) % this.menus.length, true); }
      else if (e.key === 'Home') { e.preventDefault(); const f = this.itemMeta.findIndex((x) => !x.disabled); if (f >= 0) this.setActive(f); }
      else if (e.key === 'End') { e.preventDefault(); for (let i = this.itemMeta.length - 1; i >= 0; i--) if (!this.itemMeta[i].disabled) { this.setActive(i); break; } }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (this.activeIdx >= 0) this.activateItem(this.activeIdx); }
      else if (e.key === 'Escape') { e.preventDefault(); this.closeMenu(true); }
    });

    this._onDocDown = (e) => { if (this._openIdx >= 0 && !e.composedPath().includes(this)) this.closeMenu(false); };
    this._onReposition = () => { if (this._openIdx >= 0 && this.trigs[this._openIdx]) this.positionMenu(this.trigs[this._openIdx]); };
    window.addEventListener('pointerdown', this._onDocDown);
    window.addEventListener('resize', this._onReposition);
    window.addEventListener('scroll', this._onReposition, true);

    this._mo = new MutationObserver(() => {
      if (this._openIdx < 0) this.buildBar();
    });
    this._mo.observe(this, { childList: true, subtree: true, attributes: true });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('pointerdown', this._onDocDown);
    window.removeEventListener('resize', this._onReposition);
    window.removeEventListener('scroll', this._onReposition, true);
    this._mo?.disconnect();
  }

  frame(dt) {
    const m = clamp(this.ms.step(dt), 0, 1.04);
    const vis = m > 0.02;
    this.menu.classList.toggle('vis', vis);
    this.menu.style.opacity = clamp(m * 1.8, 0, 1).toFixed(3);
    this.menu.style.transform = `translateY(${lerp(-4, 0, m).toFixed(1)}px) scale(${lerp(0.95, 1, m).toFixed(4)})`;
  }
}
fx.define('kinetix-menubar', KinetixMenubar);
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
