// Kinetix Date Picker: form-associated popover date & range picker with Intl formatting, spring calendar, and HUD lock.
// One file, no dependencies. Load it with a script tag and use <kinetix-date-picker name="date" value="2026-11-27"></kinetix-date-picker>.
// Supports mode="single|range", min, max, week-starts-on, caption-layout="label|dropdown", clearable, and FormData submission.
(() => {
function component(fx) {
const { Spring, clamp, lerp, later, at, esc, hudLock, pulseRing, squashy } = fx;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
let count = 0;

const pad2 = (n) => String(n).padStart(2, '0');
const toISO = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const parseISO = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '').trim());
  if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? d : null;
};
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const sameDay = (a, b) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

class KinetixDatePicker extends fx.Base {
  static delegates = true;
  static formAssociated = true;
  static observedAttributes = ['mode', 'value', 'start', 'end', 'min', 'max', 'week-starts-on', 'caption-layout', 'placeholder', 'clearable', 'disabled', 'open', 'label', 'locale'];
  static css = `
    :host { display: inline-block; width: var(--kx-date-picker-width, 250px); max-width: 100%; }
    :host([open]) { z-index: 2147481000; }
    .anchor { position: fixed; top: 0; left: 0; width: 0; height: 0; pointer-events: none; }
    .trig-wrap { position: relative; display: flex; align-items: center; width: 100%; }
    .trig {
      display: flex; align-items: center; gap: 8px; width: 100%; min-height: var(--kx-h, 40px); padding: 0 12px;
      border: var(--kx-bw) solid var(--kx-border); border-radius: var(--kx-r);
      background: var(--kx-card); color: var(--kx-ink); box-shadow: var(--kx-sh);
      font: 500 14px/1.2 var(--kx-font);
      text-align: left; cursor: pointer; user-select: none; -webkit-user-select: none;
      will-change: transform; transition: border-color .12s;
    }
    @media (hover: hover) and (pointer: fine) { .trig:hover:not(:disabled) { border-color: var(--kx-pri); } }
    .trig:focus-visible { border-color: var(--kx-pri); outline: 2px solid var(--kx-acc); outline-offset: 2px; }
    .trig:disabled { opacity: .5; cursor: not-allowed; }
    .ico { flex: none; width: 15px; height: 15px; fill: none; stroke: var(--kx-dim); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
    .val { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .val[data-placeholder="true"] { color: var(--kx-dim); }
    .clr {
      position: absolute; right: 8px; display: grid; place-items: center; width: 22px; height: 22px; padding: 0;
      border: 0; border-radius: 5px; background: transparent; color: var(--kx-dim); font: 700 11px/1 sans-serif; cursor: pointer;
    }
    @media (hover: hover) and (pointer: fine) { .clr:hover { background: var(--kx-track); color: var(--kx-ink); } }
    @media (hover: none) and (pointer: coarse) { .clr::after { content: ""; position: absolute; inset: -11px; } }
    .clr[hidden] { display: none; }
    :host([clearable]) .trig[data-has-val="true"] { padding-right: 34px; }
    .pop {
      position: fixed; top: 0; left: 0; z-index: 2147481000; width: 284px; max-width: calc(100vw - 16px); padding: 12px;
      border: var(--kx-bw) solid var(--kx-line); border-radius: var(--kx-r);
      background: var(--kx-card); color: var(--kx-ink); box-shadow: var(--kx-sh);
      visibility: hidden; pointer-events: none; opacity: 0; will-change: transform, opacity; outline: none;
      user-select: none; -webkit-user-select: none;
    }
    .pop.vis { visibility: visible; }
    :host([open]) .pop { pointer-events: auto; }
    .hdr { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 10px; }
    .nav-btn {
      position: relative; display: inline-grid; place-items: center; width: 30px; height: 30px; padding: 0;
      border: var(--kx-bw) solid var(--kx-border); border-radius: 6px;
      background: var(--kx-card); color: var(--kx-ink); box-shadow: 1px 2px 0 var(--kx-soft);
      cursor: pointer; will-change: transform; transition: border-color .12s;
    }
    @media (hover: hover) and (pointer: fine) { .nav-btn:hover:not(:disabled) { border-color: var(--kx-pri); } }
    @media (hover: none) and (pointer: coarse) { .nav-btn::after { content: ""; position: absolute; inset: -7px; } }
    .nav-btn:focus-visible { outline: 2px solid var(--kx-acc); outline-offset: 2px; }
    .cap { display: flex; align-items: center; justify-content: center; gap: 6px; font: 700 14px/1.2 var(--kx-font); }
    .cap select {
      height: 28px; padding: 0 6px; border: var(--kx-bw) solid var(--kx-border); border-radius: 6px;
      background: var(--kx-card); color: var(--kx-ink); font: 600 12.5px/1 var(--kx-font); cursor: pointer;
    }
    .grid-wrap { overflow: hidden; }
    .grid { width: 100%; border-collapse: collapse; will-change: transform; }
    th { padding: 0 0 6px; font: 600 11.5px/1.2 var(--kx-mono); color: var(--kx-dim); text-align: center; }
    td { padding: 1px; text-align: center; }
    .day {
      position: relative; display: inline-grid; place-items: center; width: 34px; height: 34px; padding: 0;
      border: var(--kx-bw) solid transparent; border-radius: 6px; background: transparent; color: var(--kx-ink);
      font: 500 13px/1 var(--kx-font);
      font-variant-numeric: tabular-nums; cursor: pointer; transition: background .1s, border-color .1s, color .1s;
    }
    @media (hover: hover) and (pointer: fine) { .day:hover:not(:disabled):not([data-selected="true"]) { background: var(--kx-track); } }
    .day:focus-visible { outline: 2px solid var(--kx-acc); outline-offset: 1px; z-index: 1; }
    .day[data-outside="true"] { color: var(--kx-dim); opacity: .55; }
    .day[data-today="true"]:not([data-selected="true"]) { border-color: var(--kx-acc); font-weight: 700; }
    .day[data-in-range="true"] { background: color-mix(in srgb, var(--kx-pri) 14%, transparent); border-radius: 0; }
    .day[data-selected="true"] { background: var(--kx-pri); color: var(--kx-on-pri); font-weight: 700; border-color: var(--kx-pri); }
    .day[data-range-start="true"] { border-top-left-radius: 6px; border-bottom-left-radius: 6px; }
    .day[data-range-end="true"] { border-top-right-radius: 6px; border-bottom-right-radius: 6px; }
    .day:disabled { opacity: .32; cursor: not-allowed; }`;

  get mode() { return this.getAttribute('mode') === 'range' ? 'range' : 'single'; }
  set mode(v) { this.setAttribute('mode', v === 'range' ? 'range' : 'single'); }
  get open() { return this.hasAttribute('open'); }
  set open(v) { this.toggleAttribute('open', !!v); }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(v) { this.toggleAttribute('disabled', !!v); }
  get start() { return this._start || ''; }
  set start(v) { const d = parseISO(v); this._start = d ? toISO(d) : ''; this.syncDisplay(); if (this.grid) this.renderGrid(); }
  get end() { return this._end || ''; }
  set end(v) { const d = parseISO(v); this._end = d ? toISO(d) : ''; this.syncDisplay(); if (this.grid) this.renderGrid(); }
  get value() {
    if (this.mode === 'range') return this.start && this.end ? `${this.start}/${this.end}` : this.start || '';
    return this._val || '';
  }
  set value(v) {
    if (this.mode === 'range' && String(v || '').includes('/')) {
      const [s, e] = String(v).split('/');
      this._start = parseISO(s) ? s : '';
      this._end = parseISO(e) ? e : '';
    } else {
      const d = parseISO(v);
      this._val = d ? toISO(d) : '';
      if (d) { this._view = new Date(d.getFullYear(), d.getMonth(), 1); this._focus = d; }
    }
    this.syncDisplay();
    if (this.grid) this.renderGrid();
  }

  formResetCallback() {
    this._val = parseISO(this.getAttribute('value')) ? this.getAttribute('value') : '';
    this._start = parseISO(this.getAttribute('start')) ? this.getAttribute('start') : '';
    this._end = parseISO(this.getAttribute('end')) ? this.getAttribute('end') : '';
    this.syncDisplay();
    if (this.grid) this.renderGrid();
  }

  formatDate(iso) {
    const d = parseISO(iso);
    if (!d) return '';
    try {
      return new Intl.DateTimeFormat(this.getAttribute('locale') || 'en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(d);
    } catch { return iso; }
  }

  syncDisplay() {
    if (!this.valEl) return;
    const val = this.value;
    this.internals.setFormValue(val || null);
    let text = '';
    if (this.mode === 'range') {
      if (this._start && this._end) text = `${this.formatDate(this._start)} – ${this.formatDate(this._end)}`;
      else if (this._start) text = `${this.formatDate(this._start)} – …`;
    } else if (this._val) {
      text = this.formatDate(this._val);
    }
    this.valEl.textContent = text || (this.getAttribute('placeholder') || 'Pick a date…');
    this.valEl.dataset.placeholder = String(!text);
    this.trig.dataset.hasVal = String(!!text);
    this.clrBtn.hidden = !text || !this.hasAttribute('clearable') || this.disabled;
  }

  isDisabledDate(d) {
    const iso = toISO(d);
    const min = this.getAttribute('min'), max = this.getAttribute('max');
    if (min && iso < min) return true;
    if (max && iso > max) return true;
    return false;
  }

  attributeChangedCallback(name, _, v) {
    if (!this.trig || this._syncingAttr) return;
    if (name === 'open') this.syncOpen();
    else if (name === 'disabled') { this.trig.disabled = this.disabled; if (this.disabled && this.open) this.open = false; this.syncDisplay(); }
    else if (name === 'value') this.value = v;
    else if (name === 'start') this.start = v;
    else if (name === 'end') this.end = v;
    else if (name === 'label') this.trig.setAttribute('aria-label', v || 'Date picker');
    else { this.syncDisplay(); this.renderGrid(); }
  }

  render() {
    const id = ++count;
    const lbl = esc(this.getAttribute('label') || 'Date picker');
    const calIco = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="1.5"/><path d="M5 1.8v2.4M11 1.8v2.4M2 6.5h12"/></svg>';
    const chevL = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3.5L5.5 8 10 12.5"/></svg>';
    const chevR = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5"/></svg>';
    return `<span class="anchor" aria-hidden="true"></span>
      <div class="trig-wrap">
        <button class="trig" type="button" part="trigger" aria-haspopup="dialog" aria-expanded="false" aria-controls="kx-dp-pop-${id}" aria-label="${lbl}"${this.disabled ? ' disabled' : ''}>
          ${calIco}<span class="val" part="value"></span>
        </button>
        <button class="clr" type="button" aria-label="Clear date" hidden>✕</button>
      </div>
      <div class="pop" id="kx-dp-pop-${id}" part="content" role="dialog" aria-label="${lbl}" tabindex="-1">
        <div class="hdr"><button class="nav-btn prev" type="button" aria-label="Previous month">${chevL}</button><div class="cap"></div><button class="nav-btn next" type="button" aria-label="Next month">${chevR}</button></div>
        <div class="grid-wrap"><table class="grid" role="grid" aria-label="${lbl}"><thead></thead><tbody></tbody></table></div>
      </div>`;
  }

  renderGrid() {
    const y = this._view.getFullYear(), m = this._view.getMonth();
    if (this.getAttribute('caption-layout') === 'dropdown') {
      const mOpts = SHORT_MONTHS.map((n, i) => `<option value="${i}"${i === m ? ' selected' : ''}>${n}</option>`).join('');
      const yOpts = Array.from({ length: 21 }, (_, i) => y - 10 + i).map((yr) => `<option value="${yr}"${yr === y ? ' selected' : ''}>${yr}</option>`).join('');
      this.cap.innerHTML = `<select class="m-sel" aria-label="Month">${mOpts}</select><select class="y-sel" aria-label="Year">${yOpts}</select>`;
    } else {
      this.cap.textContent = `${MONTHS[m]} ${y}`;
    }
    const startDay = clamp(+(this.getAttribute('week-starts-on') || 0) || 0, 0, 6);
    this.thead.innerHTML = `<tr>${Array.from({ length: 7 }, (_, i) => `<th>${DAYS[(startDay + i) % 7]}</th>`).join('')}</tr>`;

    const first = new Date(y, m, 1);
    const gridStart = addDays(first, -((first.getDay() - startDay + 7) % 7));
    const today = new Date();
    const selSingle = this.mode === 'single' ? parseISO(this._val) : null;
    const rStart = this.mode === 'range' ? parseISO(this._start) : null;
    const rEnd = this.mode === 'range' ? parseISO(this._end) : null;
    const hoverD = this.mode === 'range' && rStart && !rEnd ? this._hover : null;
    const lo = rStart && (rEnd || hoverD) ? (rStart <= (rEnd || hoverD) ? rStart : (rEnd || hoverD)) : rStart;
    const hi = rStart && (rEnd || hoverD) ? (rStart <= (rEnd || hoverD) ? (rEnd || hoverD) : rStart) : null;

    let rows = '';
    for (let w = 0; w < 6; w++) {
      let cells = '';
      for (let d = 0; d < 7; d++) {
        const cur = addDays(gridStart, w * 7 + d);
        const iso = toISO(cur);
        const dis = this.disabled || this.isDisabledDate(cur);
        let selected = false, inRange = false, isStart = false, isEnd = false;
        if (this.mode === 'single') selected = sameDay(cur, selSingle);
        else if (lo) {
          isStart = sameDay(cur, lo);
          isEnd = !!hi && sameDay(cur, hi);
          selected = isStart || isEnd;
          inRange = !!hi && cur > lo && cur < hi;
        }
        cells += `<td><button class="day" type="button" data-iso="${iso}" tabindex="${sameDay(cur, this._focus) ? 0 : -1}" aria-label="${cur.toDateString()}" aria-selected="${selected}" data-outside="${cur.getMonth() !== m}" data-today="${sameDay(cur, today)}" data-selected="${selected}" data-in-range="${inRange}" data-range-start="${isStart}" data-range-end="${isEnd}"${dis ? ' disabled' : ''}>${cur.getDate()}</button></td>`;
      }
      rows += `<tr>${cells}</tr>`;
    }
    this.tbody.innerHTML = rows;
  }

  positionPop() {
    const tr = this.trig.getBoundingClientRect();
    const cb = this.anchor.getBoundingClientRect();
    const pw = Math.min(284, innerWidth - 16);
    const ph = this.pop.offsetHeight || 300;
    const flip = innerHeight - tr.bottom - 10 < ph && tr.top - 10 > innerHeight - tr.bottom - 10;
    const top = flip ? Math.max(8, tr.top - ph - 6) : Math.min(innerHeight - ph - 8, tr.bottom + 6);
    const left = clamp(tr.left, 8, Math.max(8, innerWidth - pw - 8));
    this.pop.style.left = (left - cb.left).toFixed(1) + 'px';
    this.pop.style.top = (top - cb.top).toFixed(1) + 'px';
    this.pop.style.transformOrigin = flip ? '50% 100%' : '50% 0%';
  }

  syncOpen() {
    const on = this.open;
    this.trig.setAttribute('aria-expanded', String(on));
    this.ms.to = on ? 1 : 0;
    this.ms.d = on ? 28 : 34;
    if (on) {
      this.renderGrid();
      this.positionPop();
      this.pop.classList.add('vis');
      if (fx.calm) this.ms.x = 1;
      later(60, () => {
        if (!this.open) return;
        const c = at(this.pop);
        hudLock(c.x, c.y, { w: c.w, h: c.h, pad: 4, len: 8, life: 0.26 });
      });
      requestAnimationFrame(() => {
        const target = this.$(`.day[data-iso="${toISO(this._focus)}"]`) || this.$('.day:not(:disabled)');
        target?.focus({ preventScroll: true });
      });
      this.emit('kinetix:open');
    } else {
      if (fx.calm) { this.ms.x = 0; this.pop.classList.remove('vis'); }
      this.emit('kinetix:close');
    }
  }

  pickDate(iso) {
    const d = parseISO(iso);
    if (!d || this.disabled || this.isDisabledDate(d)) return;
    this._focus = d;
    this._view = new Date(d.getFullYear(), d.getMonth(), 1);
    this._syncingAttr = true;
    let done = true;
    if (this.mode === 'single') {
      this._val = iso;
      this.setAttribute('value', iso);
    } else {
      if (!this._start || (this._start && this._end)) {
        this._start = iso; this._end = ''; done = false;
      } else if (iso < this._start) {
        this._end = this._start; this._start = iso;
      } else {
        this._end = iso;
      }
      this.setAttribute('start', this._start);
      if (this._end) this.setAttribute('end', this._end); else this.removeAttribute('end');
    }
    this._syncingAttr = false;
    this.syncDisplay();
    this.renderGrid();
    const detail = { value: this.value, start: this.start, end: this.end, date: d };
    this.dispatchEvent(new CustomEvent('change', { bubbles: true, detail }));
    this.emit('kinetix:change', detail);
    if (done) {
      this.open = false;
      this.trig.focus({ preventScroll: true });
      const c = at(this.trig);
      pulseRing(c.x, c.y, { r0: 10, r1: 26, life: 0.24, w: 1.5 });
      hudLock(c.x, c.y, { w: c.w, h: c.h, pad: 4, len: 7, life: 0.26 });
    }
  }

  setup() {
    this.anchor = this.$('.anchor');
    this.trig = this.$('.trig');
    this.valEl = this.$('.val');
    this.clrBtn = this.$('.clr');
    this.pop = this.$('.pop');
    this.cap = this.$('.cap');
    this.grid = this.$('.grid');
    this.thead = this.$('thead');
    this.tbody = this.$('tbody');
    this.prevBtn = this.$('.prev');
    this.nextBtn = this.$('.next');
    this.ms = new Spring(0, 500, 30);
    this.slideX = new Spring(0, 420, 30);
    this.ts = squashy(this.trig, { low: 0.96, wide: 0.06 });

    const initVal = parseISO(this.getAttribute('value'));
    const initStart = parseISO(this.getAttribute('start'));
    const initEnd = parseISO(this.getAttribute('end'));
    this._val = initVal ? toISO(initVal) : '';
    this._start = initStart ? toISO(initStart) : '';
    this._end = initEnd ? toISO(initEnd) : '';
    const anchor = initVal || initStart || new Date();
    this._view = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
    this._focus = initVal || initStart || new Date();
    this._hover = null;

    this.syncDisplay();
    this.renderGrid();

    this.trig.addEventListener('click', () => { if (!this.disabled) this.open = !this.open; });
    this.trig.addEventListener('keydown', (e) => {
      if (!this.disabled && !this.open && (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault(); this.open = true;
      }
    });
    this.clrBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this._val = ''; this._start = ''; this._end = '';
      this._syncingAttr = true;
      this.removeAttribute('value'); this.removeAttribute('start'); this.removeAttribute('end');
      this._syncingAttr = false;
      this.syncDisplay(); this.renderGrid();
      this.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: { value: '', start: '', end: '', date: null } }));
      this.emit('kinetix:change', { value: '', start: '', end: '', date: null });
    });

    const shift = (delta) => {
      this._view = new Date(this._view.getFullYear(), this._view.getMonth() + delta, 1);
      this.slideX.x = delta > 0 ? 18 : -18; this.slideX.to = 0;
      this.renderGrid();
    };
    this.prevBtn.addEventListener('click', () => shift(-1));
    this.nextBtn.addEventListener('click', () => shift(1));
    this.cap.addEventListener('change', (e) => {
      if (e.target.classList.contains('m-sel')) this._view = new Date(this._view.getFullYear(), +e.target.value, 1);
      else if (e.target.classList.contains('y-sel')) this._view = new Date(+e.target.value, this._view.getMonth(), 1);
      this.renderGrid();
    });
    this.tbody.addEventListener('click', (e) => {
      const b = e.target.closest('.day');
      if (b && !b.disabled) this.pickDate(b.dataset.iso);
    });
    this.tbody.addEventListener('pointerover', (e) => {
      if (this.mode !== 'range' || !this._start || this._end) return;
      const b = e.target.closest('.day');
      if (!b) return;
      const d = parseISO(b.dataset.iso);
      if (d && !sameDay(d, this._hover)) { this._hover = d; this.renderGrid(); }
    });
    this.pop.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); this.open = false; this.trig.focus({ preventScroll: true }); return; }
      const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      if (step) {
        e.preventDefault();
        const next = addDays(this._focus, step);
        this._focus = next;
        if (next.getMonth() !== this._view.getMonth() || next.getFullYear() !== this._view.getFullYear()) {
          this._view = new Date(next.getFullYear(), next.getMonth(), 1);
        }
        this.renderGrid();
        this.$(`.day[data-iso="${toISO(next)}"]`)?.focus();
      } else if (e.key === 'PageUp' || e.key === 'PageDown') {
        e.preventDefault();
        shift(e.key === 'PageUp' ? -1 : 1);
      }
    });

    this._onDocDown = (e) => { if (this.open && !e.composedPath().includes(this)) this.open = false; };
    this._onReposition = () => { if (this.open) this.positionPop(); };
    window.addEventListener('pointerdown', this._onDocDown);
    window.addEventListener('resize', this._onReposition);
    window.addEventListener('scroll', this._onReposition, true);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('pointerdown', this._onDocDown);
    window.removeEventListener('resize', this._onReposition);
    window.removeEventListener('scroll', this._onReposition, true);
  }

  frame(dt) {
    this.ts.step(dt);
    const m = clamp(this.ms.step(dt), 0, 1.04);
    const sx = this.slideX.step(dt);
    const vis = m > 0.02;
    this.pop.classList.toggle('vis', vis);
    this.pop.style.opacity = clamp(m * 1.8, 0, 1).toFixed(3);
    this.pop.style.transform = `translateY(${lerp(-4, 0, m).toFixed(1)}px) scale(${lerp(0.95, 1, m).toFixed(4)})`;
    this.grid.style.transform = Math.abs(sx) < 0.1 ? '' : `translateX(${sx.toFixed(1)}px)`;
  }
}
fx.define('kinetix-date-picker', KinetixDatePicker);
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
