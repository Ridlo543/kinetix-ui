// Kinetix Sidebar: collapsible app navigation shell with spring rail, mobile drawer fallback, and HUD lock.
// One file, no dependencies. Load it with a script tag and nest <menu label="Group"><option value="..." icon="grid">Label</option></menu> plus main content.
// Supports open, collapsible="icon|offcanvas|none", side="left|right", variant="sidebar|floating|inset", el.toggle()/show()/close(), and kinetix:select.
(() => {
function component(fx) {
const { Spring, clamp, lerp, later, at, esc, hudLock, nodeGlint } = fx;

const ICONS = {
  grid: '<rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1"/><rect x="9" y="9" width="4.5" height="4.5" rx="1"/>',
  server: '<rect x="2.5" y="2.5" width="11" height="4.5" rx="1"/><rect x="2.5" y="9" width="11" height="4.5" rx="1"/><circle cx="5" cy="4.75" r=".7" fill="currentColor"/><circle cx="5" cy="11.25" r=".7" fill="currentColor"/>',
  terminal: '<path d="M3.5 5l3.5 3-3.5 3M8.5 11h4"/>',
  key: '<circle cx="5.5" cy="8" r="2.8"/><path d="M8.3 8H14M11.5 8v2.2M13.5 8v1.6"/>',
  sliders: '<path d="M3 4.5h10M3 8h10M3 11.5h10"/><circle cx="6" cy="4.5" r="1.3" fill="var(--kx-card)"/><circle cx="10.5" cy="8" r="1.3" fill="var(--kx-card)"/><circle cx="5" cy="11.5" r="1.3" fill="var(--kx-card)"/>',
  layers: '<path d="M8 2.5L14 5.5 8 8.5 2 5.5z"/><path d="M2 8.2l6 3 6-3M2 10.8l6 3 6-3"/>',
  folder: '<path d="M2.5 4.5a1 1 0 011-1h3l1.5 1.5h4.5a1 1 0 011 1v6a1 1 0 01-1 1h-9a1 1 0 01-1-1z"/>',
  shield: '<path d="M8 2.2l5 2v3.6c0 3.1-2.1 5.2-5 6-2.9-.8-5-2.9-5-6V4.2z"/>',
  home: '<path d="M2.5 7.5L8 2.8l5.5 4.7V13a1 1 0 01-1 1h-9a1 1 0 01-1-1z"/>',
  user: '<circle cx="8" cy="5.2" r="2.5"/><path d="M3.2 13.5c.6-2.4 2.4-3.5 4.8-3.5s4.2 1.1 4.8 3.5"/>',
};

class KinetixSidebar extends fx.Base {
  static fromChildren = true;
  static observedAttributes = ['open', 'collapsible', 'side', 'variant', 'value', 'label', 'mobile-breakpoint'];
  static css = `
    :host { display: block; width: 100%; max-width: 100%; }
    .shell {
      position: relative; display: flex; width: 100%; height: var(--kx-sidebar-height, 300px);
      border: var(--kx-bw) solid var(--kx-line); border-radius: var(--kx-r);
      background: var(--kx-card); color: var(--kx-ink); box-shadow: var(--kx-sh);
      overflow: hidden;
    }
    :host([side="right"]) .shell { flex-direction: row-reverse; }
    :host([variant="inset"]) .shell { background: var(--kx-track); }
    .aside {
      position: relative; flex: none; display: flex; flex-direction: column;
      width: 216px; height: 100%; overflow: hidden;
      background: var(--kx-card); border-right: var(--kx-bw) solid var(--kx-line);
      will-change: width, transform; z-index: 3;
    }
    :host([side="right"]) .aside { border-right: 0; border-left: var(--kx-bw) solid var(--kx-line); }
    :host([variant="floating"]) .aside {
      margin: 8px; height: calc(100% - 16px); border: var(--kx-bw) solid var(--kx-line);
      border-radius: var(--kx-r); box-shadow: var(--kx-sh);
    }
    .shell[data-mobile="true"] .aside {
      position: absolute; top: 0; bottom: 0; left: 0; width: min(240px, 82%);
      margin: 0; height: 100%; border-radius: 0; box-shadow: var(--kx-sh);
      visibility: hidden; pointer-events: none;
    }
    :host([side="right"]) .shell[data-mobile="true"] .aside { left: auto; right: 0; }
    .shell[data-mobile="true"] .aside.vis { visibility: visible; pointer-events: auto; }
    .backdrop {
      display: none; position: absolute; inset: 0; z-index: 2;
      background: rgba(8, 12, 20, 0.48); opacity: 0; pointer-events: none;
    }
    .shell[data-mobile="true"] .backdrop { display: block; }
    .shell[data-mobile="true"] .backdrop.vis { pointer-events: auto; }
    .sb-head {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      min-height: 44px; padding: 8px 10px; border-bottom: 1px solid var(--kx-track);
      white-space: nowrap; overflow: hidden;
    }
    .sb-head-slot { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; font-size: 13.5px; font-weight: 700; }
    .sb-body {
      flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain;
      padding: 8px 6px; display: grid; align-content: start; gap: 10px;
    }
    .grp-lbl {
      padding: 2px 8px 4px; font: 700 10.5px/1.2 var(--kx-mono);
      letter-spacing: .06em; text-transform: uppercase; color: var(--kx-dim);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .grp-list { display: grid; gap: 2px; }
    .nav-btn {
      position: relative; display: flex; align-items: center; gap: 9px; width: 100%; height: 34px;
      padding: 0 9px; border: var(--kx-bw) solid transparent; border-radius: 6px;
      background: transparent; color: var(--kx-ink);
      font: 500 13.5px/1 var(--kx-font);
      text-align: left; cursor: pointer; user-select: none; -webkit-user-select: none;
      transition: background .12s, border-color .12s, color .12s;
    }
    @media (hover: hover) and (pointer: fine) { .nav-btn:hover:not(:disabled) { background: var(--kx-track); } }
    .nav-btn[aria-current="page"] {
      background: var(--kx-pri); color: var(--kx-on-pri); border-color: var(--kx-pri); font-weight: 600;
    }
    .nav-btn:focus-visible { outline: 2px solid var(--kx-acc); outline-offset: 1px; }
    .nav-btn:disabled { opacity: .42; cursor: not-allowed; }
    .ico { flex: none; width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
    .lbl { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .bdg {
      flex: none; padding: 2px 6px; border-radius: 999px; background: var(--kx-track); color: var(--kx-dim);
      font: 700 10.5px/1 var(--kx-mono); font-variant-numeric: tabular-nums;
    }
    .nav-btn[aria-current="page"] .bdg { background: color-mix(in srgb, var(--kx-on-pri) 18%, transparent); color: var(--kx-on-pri); }
    .sb-foot {
      padding: 8px 10px; border-top: 1px solid var(--kx-track);
      font-size: 12px; color: var(--kx-dim); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .sb-foot:empty { display: none; }
    .shell[data-collapsed="icon"] .sb-head-slot,
    .shell[data-collapsed="icon"] .grp-lbl,
    .shell[data-collapsed="icon"] .lbl,
    .shell[data-collapsed="icon"] .bdg,
    .shell[data-collapsed="icon"] .sb-foot { display: none; }
    .shell[data-collapsed="icon"] .sb-head { justify-content: center; padding: 8px 6px; }
    .shell[data-collapsed="icon"] .nav-btn { justify-content: center; padding: 0; }
    .rail {
      position: absolute; top: 0; bottom: 0; right: -5px; width: 10px; padding: 0; border: 0;
      background: transparent; cursor: col-resize; z-index: 4;
    }
    :host([side="right"]) .rail { right: auto; left: -5px; }
    .rail::after {
      content: ""; position: absolute; top: 50%; left: 50%; width: 2px; height: 28px;
      transform: translate(-50%, -50%); border-radius: 2px; background: var(--kx-soft); opacity: 0; transition: opacity .12s;
    }
    .rail:focus-visible::after { opacity: 1; }
    @media (hover: hover) and (pointer: fine) { .rail:hover::after { opacity: 1; } }
    .shell[data-mobile="true"] .rail, :host([collapsible="none"]) .rail { display: none; }
    .main { flex: 1; min-width: 0; display: flex; flex-direction: column; height: 100%; }
    :host([variant="inset"]) .main {
      margin: 8px; height: calc(100% - 16px); border: var(--kx-bw) solid var(--kx-line);
      border-radius: var(--kx-r); background: var(--kx-card); overflow: hidden;
    }
    .topbar {
      display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 6px 12px;
      border-bottom: 1px solid var(--kx-track);
    }
    .trig {
      position: relative; display: inline-grid; place-items: center; width: 30px; height: 30px; padding: 0;
      border: var(--kx-bw) solid var(--kx-border); border-radius: 6px;
      background: var(--kx-card); color: var(--kx-ink); box-shadow: 1px 2px 0 var(--kx-soft);
      cursor: pointer; transition: border-color .12s;
    }
    @media (hover: hover) and (pointer: fine) { .trig:hover { border-color: var(--kx-pri); } }
    @media (hover: none) and (pointer: coarse) { .trig::after { content: ""; position: absolute; inset: -7px; } }
    .trig:focus-visible { outline: 2px solid var(--kx-acc); outline-offset: 2px; }
    :host([collapsible="none"]) .shell:not([data-mobile="true"]) .trig { display: none; }
    .crumb { font: 600 13px/1.2 var(--kx-font); color: var(--kx-dim); }
    .inset { flex: 1; min-height: 0; overflow: auto; overscroll-behavior: contain; padding: 14px 16px; font-size: 13.5px; line-height: 1.5; }
    ::slotted(menu), ::slotted(optgroup) { display: none; }`;

  get open() { return this.hasAttribute('open'); }
  set open(v) { this.toggleAttribute('open', !!v); }
  get collapsible() {
    const c = this.getAttribute('collapsible');
    return c === 'icon' || c === 'none' ? c : 'offcanvas';
  }
  set collapsible(v) { this.setAttribute('collapsible', v); }
  get side() { return this.getAttribute('side') === 'right' ? 'right' : 'left'; }
  set side(v) { this.setAttribute('side', v === 'right' ? 'right' : 'left'); }
  get value() { return this._val || ''; }
  set value(v) { this.selectValue(String(v ?? ''), true); }
  get mobileBreakpoint() { return Math.max(320, +(this.getAttribute('mobile-breakpoint') || 560) || 560); }

  show() { this.open = true; }
  close() { this.open = false; }
  toggle() { this.open = !this.open; }

  readGroups() {
    const groups = [];
    const parseMenu = (el, label) => {
      const items = [...el.querySelectorAll('option')].map((o) => ({
        v: o.hasAttribute('value') ? o.getAttribute('value') : o.textContent.trim(),
        t: o.textContent.trim(),
        icon: o.getAttribute('icon') || 'grid',
        badge: o.getAttribute('badge') || '',
        selected: o.hasAttribute('selected'),
        disabled: o.disabled || o.hasAttribute('disabled'),
        group: label,
      }));
      if (items.length) groups.push({ label, items });
    };
    for (const ch of this.children) {
      if (ch.tagName === 'MENU' || ch.tagName === 'OPTGROUP') parseMenu(ch, ch.getAttribute('label') || 'Menu');
    }
    if (!groups.length) {
      groups.push({
        label: 'Platform',
        items: [
          { v: 'overview', t: 'Overview', icon: 'grid', badge: '', selected: true, disabled: false, group: 'Platform' },
          { v: 'nodes', t: 'Cluster Nodes', icon: 'server', badge: '12', selected: false, disabled: false, group: 'Platform' },
          { v: 'logs', t: 'Telemetry Logs', icon: 'terminal', badge: '', selected: false, disabled: false, group: 'Platform' },
        ],
      });
    }
    return groups;
  }

  attributeChangedCallback(name, _, v) {
    if (!this.shell) return;
    if (name === 'open' || name === 'collapsible') this.syncLayout();
    else if (name === 'value') this.selectValue(v ?? '', true);
    else if (name === 'label') this.aside.setAttribute('aria-label', v || 'Sidebar navigation');
    else if (name === 'mobile-breakpoint') this.checkMobile();
  }

  render() {
    const lbl = esc(this.getAttribute('label') || 'Sidebar navigation');
    const panelIco = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2.5" width="12" height="11" rx="1.5"/><path d="M6 2.5v11"/></svg>';
    return `<div class="shell" part="shell">
      <div class="backdrop" part="backdrop"></div>
      <aside class="aside" part="sidebar" aria-label="${lbl}">
        <div class="sb-head" part="header">
          <div class="sb-head-slot"><slot name="header">Workspace</slot></div>
        </div>
        <nav class="sb-body" part="content" aria-label="${lbl}"></nav>
        <div class="sb-foot" part="footer"><slot name="footer"></slot></div>
        <button class="rail" type="button" part="rail" aria-label="Toggle sidebar" tabindex="-1"></button>
      </aside>
      <div class="main" part="inset">
        <div class="topbar" part="topbar">
          <button class="trig" type="button" part="trigger" aria-label="Toggle sidebar" aria-expanded="${this.open}">${panelIco}</button>
          <span class="crumb" part="crumb"></span>
        </div>
        <div class="inset"><slot></slot></div>
      </div>
    </div>`;
  }

  buildNav() {
    this.groups = this.readGroups();
    this.nav.innerHTML = this.groups.map((g) => {
      const btns = g.items.map((it) => {
        const path = ICONS[it.icon] || ICONS.grid;
        const bdg = it.badge ? `<span class="bdg">${esc(it.badge)}</span>` : '';
        return `<button class="nav-btn" type="button" part="item" data-value="${esc(it.v)}" data-group="${esc(g.label)}" title="${esc(it.t)}"${it.disabled ? ' disabled' : ''}><svg class="ico" viewBox="0 0 16 16" aria-hidden="true">${path}</svg><span class="lbl">${esc(it.t)}</span>${bdg}</button>`;
      }).join('');
      return `<div class="grp"><div class="grp-lbl">${esc(g.label)}</div><div class="grp-list">${btns}</div></div>`;
    }).join('');
    this.navBtns = [...this.nav.querySelectorAll('.nav-btn')];
    const want = this.getAttribute('value');
    const all = this.groups.flatMap((g) => g.items);
    const picked = want !== null ? all.find((x) => x.v === want) : (all.find((x) => x.selected) || all[0]);
    this.selectValue(picked ? picked.v : '', true);
  }

  selectValue(v, quiet = false) {
    const btn = this.navBtns?.find((b) => b.dataset.value === v && !b.disabled);
    if (!btn) return;
    this._val = v;
    this.navBtns.forEach((b) => b.setAttribute('aria-current', b === btn ? 'page' : 'false'));
    const label = btn.querySelector('.lbl')?.textContent || v;
    this.crumb.textContent = `${btn.dataset.group} / ${label}`;
    if (!quiet) {
      const c = at(btn);
      hudLock(c.x, c.y, { w: c.w, h: c.h, pad: 3, len: 6, life: 0.24 });
      nodeGlint(c.x + c.w * 0.42, c.y, { r: 6, life: 0.26 });
      const detail = { value: v, label, group: btn.dataset.group };
      this.dispatchEvent(new CustomEvent('change', { bubbles: true, detail }));
      this.emit('kinetix:select', detail);
      if (this._mobile && this.open) this.open = false;
    }
  }

  checkMobile() {
    const w = this.shell.clientWidth || 640;
    const mob = w < this.mobileBreakpoint;
    if (mob !== this._mobile) {
      this._mobile = mob;
      this.shell.dataset.mobile = String(mob);
      if (mob && this.open && !this._userOpened) this.open = false;
      this.syncLayout(true);
    }
  }

  syncLayout(instant = false) {
    const isOpen = this.collapsible === 'none' ? true : this.open;
    this.trig.setAttribute('aria-expanded', String(isOpen));
    if (this._mobile) {
      this.shell.removeAttribute('data-collapsed');
      this.aside.style.width = '';
      this.slideS.to = isOpen ? 1 : 0;
      if (instant) { this.slideS.x = this.slideS.to; this.slideS.v = 0; }
    } else {
      const targetW = isOpen ? 216 : (this.collapsible === 'icon' ? 54 : 0);
      this.shell.dataset.collapsed = !isOpen && this.collapsible === 'icon' ? 'icon' : '';
      this.widthS.to = targetW;
      if (instant) { this.widthS.x = targetW; this.widthS.v = 0; }
      this.aside.style.transform = '';
      this.aside.classList.remove('vis');
      this.backdrop.classList.remove('vis');
    }
    this.emit('kinetix:toggle', { open: isOpen });
  }

  setup() {
    this.shell = this.$('.shell');
    this.aside = this.$('.aside');
    this.backdrop = this.$('.backdrop');
    this.nav = this.$('.sb-body');
    this.trig = this.$('.trig');
    this.rail = this.$('.rail');
    this.crumb = this.$('.crumb');
    this._mobile = false;
    this._userOpened = false;

    this.widthS = new Spring(this.open || this.collapsible === 'none' ? 216 : (this.collapsible === 'icon' ? 54 : 0), 380, 30);
    this.slideS = new Spring(0, 420, 32);

    this.buildNav();
    this.checkMobile();
    this.syncLayout(true);

    this._ro = new ResizeObserver(() => this.checkMobile());
    this._ro.observe(this.shell);

    const onToggle = () => {
      this._userOpened = true;
      this.toggle();
      const c = at(this.trig);
      hudLock(c.x, c.y, { w: c.w, h: c.h, pad: 4, len: 6, life: 0.22 });
    };
    this.trig.addEventListener('click', onToggle);
    this.rail.addEventListener('click', onToggle);
    this.backdrop.addEventListener('click', () => { this.open = false; });

    this.nav.addEventListener('click', (e) => {
      const b = e.target.closest('.nav-btn');
      if (b && !b.disabled) this.selectValue(b.dataset.value, false);
    });

    this.nav.addEventListener('keydown', (e) => {
      const enabled = this.navBtns.filter((b) => !b.disabled);
      const cur = enabled.indexOf(this.root.activeElement);
      if (cur < 0) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); enabled[(cur + 1) % enabled.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); enabled[(cur - 1 + enabled.length) % enabled.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); enabled[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); enabled[enabled.length - 1].focus(); }
    });

    this.shell.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this._mobile && this.open) {
        e.preventDefault();
        this.open = false;
        this.trig.focus({ preventScroll: true });
      }
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._ro?.disconnect();
  }

  frame(dt) {
    if (this._mobile) {
      const m = clamp(this.slideS.step(dt), 0, 1.02);
      const vis = m > 0.02;
      this.aside.classList.toggle('vis', vis);
      this.backdrop.classList.toggle('vis', vis);
      this.backdrop.style.opacity = clamp(m, 0, 1).toFixed(3);
      const dir = this.side === 'right' ? 1 : -1;
      this.aside.style.transform = `translateX(${(dir * (1 - m) * 100).toFixed(2)}%)`;
    } else {
      const w = Math.max(0, this.widthS.step(dt));
      this.aside.style.width = w.toFixed(1) + 'px';
      this.aside.style.borderRightWidth = w < 1 && this.side === 'left' ? '0px' : '';
      this.aside.style.borderLeftWidth = w < 1 && this.side === 'right' ? '0px' : '';
    }
  }
}
fx.define('kinetix-sidebar', KinetixSidebar);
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
