// Kinetix Robot: futuristic interactive multi-part SVG mascot built on KinetixFX.
// Features 2.5D head parallax, dynamic Bezier arm/antenna flexing, counter-rotating reactor rings,
// SVG stroke-dashoffset HUD reticle, OLED boot sequence, thruster chevrons, and cybernetic VFX.
// Usage: <kinetix-robot state="idle" shell="titanium"></kinetix-robot>
(() => {
function component(fx) {
const { Spring, clamp, at, later, persist } = fx;

const SHELLS = {
  titanium: {
    shell: '#eef4ff', shade: '#b8c9eb', hi: '#ffffff', cobalt: '#1e40ff',
    ink: '#0b1224', visor: '#090f1d', cyan: '#00f0ff', core: '#00f0ff',
    shOuter: 'rgba(0, 229, 255, 0.14)', shInner: 'rgba(30, 64, 255, 0.34)',
    fx: { fill: '#eef4ff', shade: '#1e3a8a', line: '#00e5ff', accent: '#38bdf8', ink: '#0b1224' }
  },
  cyber: {
    shell: '#1c2538', shade: '#111827', hi: '#475b82', cobalt: '#0ea5e9',
    ink: '#050811', visor: '#050914', cyan: '#00f0ff', core: '#00f0ff',
    shOuter: 'rgba(0, 240, 255, 0.16)', shInner: 'rgba(14, 165, 233, 0.36)',
    fx: { fill: '#e0f7ff', shade: '#0c4a6e', line: '#00f0ff', accent: '#38bdf8', ink: '#050811' }
  },
  cobalt: {
    shell: '#dce6ff', shade: '#9cb6f5', hi: '#f4f7ff', cobalt: '#1230c8',
    ink: '#0b1224', visor: '#0a0f22', cyan: '#00f0ff', core: '#00f0ff',
    shOuter: 'rgba(56, 189, 248, 0.14)', shInner: 'rgba(18, 48, 200, 0.34)',
    fx: { fill: '#eef4ff', shade: '#1e3a8a', line: '#38bdf8', accent: '#00f0ff', ink: '#0b1224' }
  },
  studio: {
    shell: '#ffffff', shade: '#b8b3ff', hi: '#ffffff', cobalt: '#5a4fd8',
    ink: '#1d1a4a', visor: '#1d1a4a', cyan: '#00f0ff', core: '#ff5fa8',
    shOuter: '#e6e4fb', shInner: '#b8b3ff',
    fx: { fill: '#ffffff', shade: '#b8b3ff', line: '#5a4fd8', accent: '#ff5fa8', ink: '#1d1a4a' }
  },
};

// Parametric curved arm + cel-shadow paths so limbs flex organically instead of rotating like rigid sticks.
function armPaths(side, bend) {
  const b = clamp(bend, -24, 24);
  const ux = -0.322, uy = 0.947;
  const nx = -0.947, ny = -0.322;
  const sh = 0.0042 * b * b;
  const tx = 68 + nx * b - ux * sh;
  const ty = 340 + ny * b - uy * sh;
  const ang = b * 0.02;
  const ca = Math.cos(ang), sa = Math.sin(ang);
  const tux = ux * ca - uy * sa, tuy = ux * sa + uy * ca;
  const tnx = -tuy, tny = tux;
  const r = 15.5;
  const ox = tx + tnx * r, oy = ty + tny * r;
  const ix = tx - tnx * r, iy = ty - tny * r;
  const c1x = 78 + nx * b * 0.28, c1y = 282 + ny * b * 0.28;
  const c2x = ox - tux * 30 + nx * b * 0.12, c2y = oy - tuy * 30 + ny * b * 0.12;
  const c3x = ix - tux * 30 + nx * b * 0.12, c3y = iy - tuy * 30 + ny * b * 0.12;
  const c4x = 114 + nx * b * 0.22, c4y = 280 + ny * b * 0.22;
  const mx = (x) => (side < 0 ? x : 400 - x).toFixed(1);
  const my = (y) => y.toFixed(1);
  const sweep = side < 0 ? 0 : 1;
  const main = `M${mx(114)} ${my(250)} C${mx(102)} ${my(244)} ${mx(86)} ${my(250)} ${mx(80)} ${my(266)} C${mx(c1x)} ${my(c1y)} ${mx(c2x)} ${my(c2y)} ${mx(ox)} ${my(oy)} A${r} ${r} 0 0 ${sweep} ${mx(ix)} ${my(iy)} C${mx(c3x)} ${my(c3y)} ${mx(c4x)} ${my(c4y)} ${mx(118)} ${my(276)} C${mx(121)} ${my(264)} ${mx(120)} ${my(254)} ${mx(114)} ${my(250)} Z`;
  const shade = `M${mx(106 + nx * b * 0.15)} ${my(268 + ny * b * 0.15)} C${mx(c4x - tnx * 5)} ${my(c4y - tny * 5)} ${mx(c3x - tnx * 6)} ${my(c3y - tny * 6)} ${mx(tx - tux * 2 - tnx * 4)} ${my(ty - tuy * 2 - tny * 4)} L${mx(tx + tux * 24 - tnx * 28)} ${my(ty + tuy * 24 - tny * 28)} L${mx(136)} ${my(268)} Z`;
  return [main, shade];
}

// Parametric curved antenna path + tip coordinates so antennas and emitter nodes flex together.
function antGeom(side, bend) {
  const b = clamp(bend, -14, 14);
  const tx = 86 + b, ty = 25 + Math.abs(b) * 0.18;
  const ox = tx - 6.2, ix = tx + 6.2;
  const mx = (x) => (side < 0 ? x : 400 - x).toFixed(1);
  const my = (y) => y.toFixed(1);
  const sweep = side < 0 ? 1 : 0;
  const d = `M${mx(73)} ${my(74)} C${mx(70 + b * 0.25)} ${my(50)} ${mx(ox - b * 0.15)} ${my(34)} ${mx(ox)} ${my(ty)} A6.2 6.2 0 0 ${sweep} ${mx(ix)} ${my(ty)} C${mx(ix - b * 0.15)} ${my(36)} ${mx(98 + b * 0.2)} ${my(52)} ${mx(95)} ${my(72)} Z`;
  return { d, tipX: Number(mx(tx)), tipY: Number(my(ty)) };
}

class KinetixRobot extends fx.Base {
  static delegates = true;
  static observedAttributes = ['state', 'shell', 'paused', 'draggable'];
  static css = `
    :host { display: inline-block; width: var(--kx-robot-size, 260px); max-width: 100%; }
    .stage { position: relative; display: grid; place-items: center; width: 100%; aspect-ratio: 400 / 420; border: 0; padding: 0; background: none; cursor: grab; user-select: none; -webkit-user-select: none; touch-action: none; }
    .stage.dragging { cursor: grabbing; }
    :host([draggable="false"]) .stage { cursor: pointer; touch-action: manipulation; }
    .stage:focus-visible { outline: 2.5px solid var(--robot-cyan, #00f0ff); outline-offset: 6px; border-radius: 22px; }
    svg { width: 100%; height: 100%; overflow: visible; }
    .stage.inv #robot-visor-bg { fill: #eef4ff; }
    .stage.inv #robot-eye-l ellipse, .stage.inv #robot-eye-r ellipse { fill: var(--robot-ink, #0b1224); }
    .stage.inv #robot-mouth { stroke: var(--robot-ink, #0b1224); }
    .stage.inv #robot-core-mid { fill: #eef4ff; }
    .stage.inv #robot-hud-brackets path { stroke: var(--robot-ink, #0b1224); }
  `;

  get state() { return this.getAttribute('state') || 'idle'; }
  set state(v) { this.setAttribute('state', v); }
  get shell() { return this.getAttribute('shell') || 'titanium'; }
  set shell(v) { this.setAttribute('shell', v); }
  get paused() { return this.hasAttribute('paused') || !!this.motionPaused; }
  set paused(v) { if (v) this.setAttribute('paused', ''); else this.removeAttribute('paused'); }
  get draggable() { return this.getAttribute('draggable') !== 'false'; }
  set draggable(v) { if (v === false || v === 'false') this.setAttribute('draggable', 'false'); else this.removeAttribute('draggable'); }

  attributeChangedCallback(name, oldV, newV) {
    if (!this.ready || oldV === newV) return;
    if (name === 'shell') this.applyShell();
    if (name === 'state') this.onStateChange(newV || 'idle');
    if (name === 'paused') this.setMotionPaused(this.hasAttribute('paused'));
  }

  render() {
    return `
      <button class="stage" type="button" part="stage" aria-label="Interactive Futuristic Robot. Click to trigger EMP pulse.">
        <svg viewBox="0 0 400 420" part="svg" aria-hidden="true">
          <defs>
            <clipPath id="kx-visor-clip">
              <path d="M200 50 C256 50 282 68 282 112 C282 156 256 174 200 174 C144 174 118 156 118 112 C118 68 144 50 200 50 Z"/>
            </clipPath>
            <clipPath id="kx-head-clip">
              <path d="M200 28 C282 28 324 56 324 112 C324 168 282 196 200 196 C118 196 76 168 76 112 C76 56 118 28 200 28 Z"/>
            </clipPath>
            <clipPath id="kx-torso-clip">
              <path d="M200 204 C252 204 282 228 284 278 C286 332 254 368 200 368 C146 368 114 332 116 278 C118 228 148 204 200 204 Z"/>
            </clipPath>
            <clipPath id="kx-arm-l-clip"><path id="robot-arm-l-clip-path" d=""/></clipPath>
            <clipPath id="kx-arm-r-clip"><path id="robot-arm-r-clip-path" d=""/></clipPath>
          </defs>

          <g id="robot-shadow">
            <ellipse cx="200" cy="394" rx="82" ry="13.5" fill="var(--robot-sh-outer, rgba(0, 229, 255, 0.14))"/>
            <ellipse cx="200" cy="394" rx="50" ry="7.5" fill="var(--robot-sh-inner, rgba(30, 64, 255, 0.34))"/>
          </g>

          <g id="robot-body">
            <g id="robot-thrusters" opacity="0">
              <path d="M174 368 L200 384 L226 368" fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M182 378 L200 391 L218 378" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>
            </g>

            <g id="robot-arm-l">
              <g id="robot-hand-l">
                <g clip-path="url(#kx-arm-l-clip)">
                  <path id="robot-arm-l-fill" d="" fill="var(--robot-shell, #eef4ff)"/>
                  <path id="robot-arm-l-shade" d="" fill="var(--robot-shade, #b8c9eb)"/>
                </g>
                <path id="robot-arm-l-main" d="" fill="none" stroke="var(--robot-ink, #0b1224)" stroke-width="3.2" stroke-linejoin="round"/>
              </g>
              <path d="M126 216 C98 216 80 234 73 262 C86 273 104 277 117 273 C123 256 127 236 126 216 Z"
                    fill="var(--robot-cobalt, #1e40ff)" stroke="var(--robot-ink, #0b1224)" stroke-width="3.2" stroke-linejoin="round"/>
              <path d="M91 226 C96 242 100 258 102 272" fill="none" stroke="var(--robot-shell, #eef4ff)" stroke-width="3.4" stroke-linecap="round"/>
              <path d="M104 220 C108 238 111 256 112 271" fill="none" stroke="var(--robot-shell, #eef4ff)" stroke-width="3.4" stroke-linecap="round"/>
            </g>

            <g id="robot-arm-r">
              <g id="robot-hand-r">
                <g clip-path="url(#kx-arm-r-clip)">
                  <path id="robot-arm-r-fill" d="" fill="var(--robot-shell, #eef4ff)"/>
                  <path id="robot-arm-r-shade" d="" fill="var(--robot-shade, #b8c9eb)"/>
                </g>
                <path id="robot-arm-r-main" d="" fill="none" stroke="var(--robot-ink, #0b1224)" stroke-width="3.2" stroke-linejoin="round"/>
              </g>
              <path d="M274 216 C302 216 320 234 327 262 C314 273 296 277 283 273 C277 256 273 236 274 216 Z"
                    fill="var(--robot-cobalt, #1e40ff)" stroke="var(--robot-ink, #0b1224)" stroke-width="3.2" stroke-linejoin="round"/>
              <path d="M309 226 C304 242 300 258 298 272" fill="none" stroke="var(--robot-shell, #eef4ff)" stroke-width="3.4" stroke-linecap="round"/>
              <path d="M296 220 C292 238 289 256 288 271" fill="none" stroke="var(--robot-shell, #eef4ff)" stroke-width="3.4" stroke-linecap="round"/>
            </g>

            <g id="robot-neck">
              <path d="M162 188 Q200 193 238 188 C242 196 241 206 235 210 Q200 215 165 210 C159 206 158 196 162 188 Z"
                    fill="var(--robot-cobalt, #1e40ff)" stroke="var(--robot-ink, #0b1224)" stroke-width="3.2" stroke-linejoin="round"/>
            </g>

            <g id="robot-torso">
              <g clip-path="url(#kx-torso-clip)">
                <rect x="100" y="196" width="200" height="180" fill="var(--robot-shell, #eef4ff)"/>
                <path d="M272 220 C286 272 270 336 212 356 C172 370 132 354 114 330 L114 376 L294 376 L294 220 Z"
                      fill="var(--robot-shade, #b8c9eb)"/>
                <path d="M136 224 C154 212 182 210 206 212" fill="none" stroke="var(--robot-hi, #ffffff)" stroke-width="5" stroke-linecap="round" opacity="0.85"/>
                <path d="M142 318 L164 318 L172 328 L228 328 L236 318 L258 318" fill="none" stroke="var(--robot-ink, #0b1224)" stroke-width="1.8" opacity="0.22" stroke-linecap="round"/>
              </g>
              <path d="M200 204 C252 204 282 228 284 278 C286 332 254 368 200 368 C146 368 114 332 116 278 C118 228 148 204 200 204 Z"
                    fill="none" stroke="var(--robot-ink, #0b1224)" stroke-width="3.2"/>
              <g id="robot-core">
                <circle cx="200" cy="268" r="35" fill="var(--robot-cobalt, #1e40ff)" stroke="var(--robot-ink, #0b1224)" stroke-width="3"/>
                <circle id="robot-core-ring-outer" cx="200" cy="268" r="29" fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="2" stroke-dasharray="26 19.55" stroke-linecap="round" opacity="0.8"/>
                <circle id="robot-core-mid" cx="200" cy="268" r="21.5" fill="var(--robot-core, #00f0ff)" stroke="var(--robot-ink, #0b1224)" stroke-width="2.4"/>
                <circle cx="200" cy="268" r="10.5" fill="var(--robot-shell, #eef4ff)" stroke="var(--robot-ink, #0b1224)" stroke-width="2.2"/>
              </g>
            </g>

            <g id="robot-head-group">
              <g id="robot-ear-l">
                <path id="robot-ant-l-path" d="" fill="var(--robot-cobalt, #1e40ff)" stroke="var(--robot-ink, #0b1224)" stroke-width="3.2" stroke-linejoin="round"/>
                <circle id="robot-ant-tip-l" cx="86" cy="25" r="4.2" fill="var(--robot-cyan, #00f0ff)" stroke="var(--robot-ink, #0b1224)" stroke-width="1.8"/>
                <path d="M92 68 C62 70 54 88 54 112 C54 136 62 154 92 156 Z"
                      fill="var(--robot-cobalt, #1e40ff)" stroke="var(--robot-ink, #0b1224)" stroke-width="3.2" stroke-linejoin="round"/>
                <path d="M81 72 C70 92 70 132 81 152" fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="6.5" stroke-linecap="round"/>
                <g id="robot-eq-l">
                  <rect x="60" y="98" width="4.5" height="6" rx="2" fill="var(--robot-shell, #eef4ff)"/>
                  <rect x="60" y="108" width="4.5" height="8" rx="2" fill="var(--robot-cyan, #00f0ff)"/>
                  <rect x="60" y="120" width="4.5" height="6" rx="2" fill="var(--robot-shell, #eef4ff)"/>
                </g>
              </g>

              <g id="robot-ear-r">
                <path id="robot-ant-r-path" d="" fill="var(--robot-cobalt, #1e40ff)" stroke="var(--robot-ink, #0b1224)" stroke-width="3.2" stroke-linejoin="round"/>
                <circle id="robot-ant-tip-r" cx="314" cy="25" r="4.2" fill="var(--robot-cyan, #00f0ff)" stroke="var(--robot-ink, #0b1224)" stroke-width="1.8"/>
                <path d="M308 68 C338 70 346 88 346 112 C346 136 338 154 308 156 Z"
                      fill="var(--robot-cobalt, #1e40ff)" stroke="var(--robot-ink, #0b1224)" stroke-width="3.2" stroke-linejoin="round"/>
                <path d="M319 72 C330 92 330 132 319 152" fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="6.5" stroke-linecap="round"/>
                <g id="robot-eq-r">
                  <rect x="335.5" y="98" width="4.5" height="6" rx="2" fill="var(--robot-shell, #eef4ff)"/>
                  <rect x="335.5" y="108" width="4.5" height="8" rx="2" fill="var(--robot-cyan, #00f0ff)"/>
                  <rect x="335.5" y="120" width="4.5" height="6" rx="2" fill="var(--robot-shell, #eef4ff)"/>
                </g>
              </g>

              <g id="robot-head-shell">
                <g clip-path="url(#kx-head-clip)">
                  <rect x="70" y="20" width="260" height="184" fill="var(--robot-shell, #eef4ff)"/>
                  <path d="M312 52 C320 112 294 168 222 184 C166 196 110 180 82 154 L82 204 L330 204 L330 52 Z"
                        fill="var(--robot-shade, #b8c9eb)"/>
                  <path d="M114 44 C140 34 178 32 214 34" fill="none" stroke="var(--robot-hi, #ffffff)" stroke-width="5.5" stroke-linecap="round" opacity="0.9"/>
                </g>
                <path d="M200 28 C282 28 324 56 324 112 C324 168 282 196 200 196 C118 196 76 168 76 112 C76 56 118 28 200 28 Z"
                      fill="none" stroke="var(--robot-ink, #0b1224)" stroke-width="3.2"/>
              </g>

              <g id="robot-visor-group">
                <path id="robot-visor-bg" d="M200 50 C256 50 282 68 282 112 C282 156 256 174 200 174 C144 174 118 156 118 112 C118 68 144 50 200 50 Z"
                      fill="var(--robot-visor, #090f1d)" stroke="var(--robot-ink, #0b1224)" stroke-width="3"/>
                <g clip-path="url(#kx-visor-clip)">
                  <g id="robot-visor-screen">
                    <path id="robot-visor-grid" d="M120 82 H280 M120 112 H280 M120 142 H280 M160 52 V172 M200 52 V172 M240 52 V172"
                          fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="0.7" opacity="0.08"/>
                    <path id="robot-visor-glint" d="M112 78 L186 42 L214 42 L112 104 Z" fill="#ffffff" opacity="0.08"/>
                    <g id="robot-hud-brackets" opacity="0.7">
                      <path class="hud-draw" pathLength="1" d="M128 74 V62 H142" fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      <path class="hud-draw" pathLength="1" d="M272 74 V62 H258" fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      <path class="hud-draw" pathLength="1" d="M128 150 V162 H142" fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      <path class="hud-draw" pathLength="1" d="M272 150 V162 H258" fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </g>
                    <g id="robot-face">
                      <ellipse id="robot-blush-l" cx="142" cy="124" rx="11" ry="5.5" fill="#ff5fa8" opacity="0"/>
                      <ellipse id="robot-blush-r" cx="258" cy="124" rx="11" ry="5.5" fill="#ff5fa8" opacity="0"/>
                      <g id="robot-eye-l">
                        <ellipse cx="160" cy="100" rx="16" ry="16.5" fill="var(--robot-cyan, #00f0ff)"/>
                        <circle cx="154" cy="93" r="4.5" fill="#ffffff" opacity="0.88"/>
                      </g>
                      <g id="robot-eye-r">
                        <ellipse cx="240" cy="100" rx="16" ry="16.5" fill="var(--robot-cyan, #00f0ff)"/>
                        <circle cx="234" cy="93" r="4.5" fill="#ffffff" opacity="0.88"/>
                      </g>
                      <g id="robot-eyes-happy" opacity="0">
                        <path d="M144 104 Q160 84 176 104" fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="8.5" stroke-linecap="round"/>
                        <path d="M224 104 Q240 84 256 104" fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="8.5" stroke-linecap="round"/>
                      </g>
                      <g id="robot-eyes-alert" opacity="0">
                        <path d="M144 90 L176 100 L146 110" fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M256 90 L224 100 L254 110" fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>
                      </g>
                      <g id="robot-eyes-sleep" opacity="0">
                        <path d="M144 102 Q160 112 176 102" fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="7.5" stroke-linecap="round"/>
                        <path d="M224 102 Q240 112 256 102" fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="7.5" stroke-linecap="round"/>
                      </g>
                      <path id="robot-mouth" d="M178 130 Q200 152 222 130"
                            fill="none" stroke="var(--robot-cyan, #00f0ff)" stroke-width="9" stroke-linecap="round"/>
                    </g>
                    <g id="robot-scan-beam" opacity="0">
                      <rect x="118" y="50" width="164" height="14" fill="var(--robot-cyan, #00f0ff)" opacity="0.18"/>
                      <rect x="118" y="62" width="164" height="2.5" fill="#ffffff" opacity="0.9"/>
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </svg>
      </button>`;
  }

  setup() {
    this.btn = this.$('.stage');
    this.shadowG = this.$('#robot-shadow');
    this.bodyG = this.$('#robot-body');
    this.thrusters = this.$('#robot-thrusters');
    this.headG = this.$('#robot-head-group');
    this.earL = this.$('#robot-ear-l');
    this.earR = this.$('#robot-ear-r');
    this.antLPath = this.$('#robot-ant-l-path');
    this.antRPath = this.$('#robot-ant-r-path');
    this.antTipL = this.$('#robot-ant-tip-l');
    this.antTipR = this.$('#robot-ant-tip-r');
    this.eqL = [...this.$$('#robot-eq-l rect')];
    this.eqR = [...this.$$('#robot-eq-r rect')];
    this.visorG = this.$('#robot-visor-group');
    this.visorScreen = this.$('#robot-visor-screen');
    this.glint = this.$('#robot-visor-glint');
    this.hudBrackets = this.$('#robot-hud-brackets');
    this.hudPaths = [...this.$$('.hud-draw')];
    this.faceG = this.$('#robot-face');
    this.eyeL = this.$('#robot-eye-l');
    this.eyeR = this.$('#robot-eye-r');
    this.eyesHappy = this.$('#robot-eyes-happy');
    this.eyesAlert = this.$('#robot-eyes-alert');
    this.eyesSleep = this.$('#robot-eyes-sleep');
    this.blushL = this.$('#robot-blush-l');
    this.blushR = this.$('#robot-blush-r');
    this.mouth = this.$('#robot-mouth');
    this.armL = this.$('#robot-arm-l');
    this.armR = this.$('#robot-arm-r');
    this.armLMain = this.$('#robot-arm-l-main');
    this.armLFill = this.$('#robot-arm-l-fill');
    this.armLClip = this.$('#robot-arm-l-clip-path');
    this.armLShade = this.$('#robot-arm-l-shade');
    this.armRMain = this.$('#robot-arm-r-main');
    this.armRFill = this.$('#robot-arm-r-fill');
    this.armRClip = this.$('#robot-arm-r-clip-path');
    this.armRShade = this.$('#robot-arm-r-shade');
    this.coreG = this.$('#robot-core');
    this.coreRingOuter = this.$('#robot-core-ring-outer');
    this.scanBeam = this.$('#robot-scan-beam');
    this.back = this.backLayer();

    this.t = 0;
    this.seq = 0;
    this.bootSeq = 0;
    this.motionPaused = false;
    this.coreAngle = 0;
    this.coreRpm = 24;
    this.ptrX = 0; this.ptrY = 0;
    this.lastPtrAt = -10;
    this.autoLookX = 0; this.autoLookY = 0;
    this.prevBodyY = 0;
    this.airborne = false;
    this.dragging = false;
    this.dragX = 0; this.dragY = 0;
    this.lastHoverX = 0; this.lastHoverY = 0;
    this.suppressClick = false;
    // Multi-spring chain for organic follow-through, Bezier flexing, and OLED visor boot
    this.bodyX = new Spring(0, 180, 14);
    this.bodyY = new Spring(0, 240, 13);
    this.bodySq = new Spring(1, 380, 14);
    this.bodyTilt = new Spring(0, 180, 13);
    this.headX = new Spring(0, 220, 14);
    this.headY = new Spring(0, 280, 12);
    this.headTilt = new Spring(0, 200, 13);
    this.headSq = new Spring(1, 360, 13);
    this.lookX = new Spring(0, 190, 17);
    this.lookY = new Spring(0, 190, 17);
    this.blink = new Spring(1, 540, 23);
    this.visorOpen = new Spring(1, 320, 18);
    this.hudDraw = new Spring(1, 220, 20);
    this.armLAng = new Spring(0, 200, 13);
    this.armRAng = new Spring(0, 200, 13);
    this.armLBend = new Spring(0, 240, 12);
    this.armRBend = new Spring(0, 240, 12);
    this.antLBend = new Spring(0, 260, 10);
    this.antRBend = new Spring(0, 260, 10);
    this.mouthW = new Spring(22, 260, 18);
    this.mouthY = new Spring(0, 260, 18);
    this.mouthC = new Spring(22, 260, 18);
    this.coreScale = new Spring(1, 300, 13);

    this.applyShell();
    this.onStateChange(this.state, true);
    this.frame(0);

    this._onMove = (e) => {
      if (fx.calm || this.motionPaused || this.dragging || this.state === 'sleep') return;
      const b = this.btn.getBoundingClientRect();
      if (!b.width) return;
      const cx = b.left + b.width * 0.5, cy = b.top + b.height * 0.3;
      this.ptrX = clamp((e.clientX - cx) / 260, -1, 1);
      this.ptrY = clamp((e.clientY - cy) / 260, -1, 1);
      this.lastPtrAt = this.t;
    };
    window.addEventListener('pointermove', this._onMove, { passive: true });

    let activeId = null;
    let grabStartX = 0, grabStartY = 0;
    let grabBaseX = 0, grabBaseY = 0;
    let samples = [];
    const rubber = (d, limit = 92) => (d * limit) / (Math.abs(d) + limit);
    const sampleVel = () => {
      const now = performance.now();
      while (samples.length > 2 && now - samples[0].t > 90) samples.shift();
      if (samples.length < 2 || now - samples[samples.length - 1].t > 120) return [0, 0];
      const a = samples[0], b = samples[samples.length - 1];
      const dt = Math.max(0.008, (b.t - a.t) / 1000);
      const rect = this.btn.getBoundingClientRect();
      const sc = rect.width ? 400 / rect.width : 1;
      return [clamp(((b.x - a.x) * sc) / dt, -1400, 1400), clamp(((b.y - a.y) * sc) / dt, -1400, 1400)];
    };

    this.btn.addEventListener('pointerdown', (e) => {
      if (e.button && e.button !== 0) return;
      activeId = e.pointerId;
      this.btn.setPointerCapture?.(e.pointerId);
      grabStartX = e.clientX;
      grabStartY = e.clientY;
      // Interruptible grab: capture live on-screen offset so catching mid-flight never jumps
      grabBaseX = this.bodyX.x + this.lastHoverX;
      grabBaseY = this.bodyY.x + this.lastHoverY;
      this.dragX = grabBaseX;
      this.dragY = grabBaseY;
      this.bodyX.x = 0; this.bodyX.v = 0;
      this.bodyY.x = 0; this.bodyY.v = 0;
      this.dragging = false;
      this.suppressClick = false;
      samples = [{ x: e.clientX, y: e.clientY, t: performance.now() }];

      this.bodySq.to = 0.82;
      this.bodyY.to = 12;
      this.headY.to = 7;
      this.headTilt.to = -5;
      this.armLAng.to = 16;
      this.armRAng.to = -16;
      this.armLBend.to = 9;
      this.armRBend.to = 9;
      const c = at(this.btn, 0.5, -0.04);
      this.fxTicks(c.x, c.y, { dir: -Math.PI / 2, n: 3, r: 6, len: 12, fan: 0.5, life: 0.12 });
    });

    this.btn.addEventListener('pointermove', (e) => {
      if (e.pointerId !== activeId) return;
      const now = performance.now();
      samples.push({ x: e.clientX, y: e.clientY, t: now });
      if (samples.length > 6) samples.shift();
      const rawDx = e.clientX - grabStartX;
      const rawDy = e.clientY - grabStartY;
      if (!this.dragging && this.draggable && Math.hypot(rawDx, rawDy) > 6) {
        this.dragging = true;
        this.btn.classList.add('dragging');
        this.bodySq.to = 1.04;
        this.bodyY.to = 0;
        this.headY.to = 0;
        this.emit('robot:dragstart', { state: this.state });
      }
      if (!this.dragging) return;
      const rect = this.btn.getBoundingClientRect();
      const sc = rect.width ? 400 / rect.width : 1;
      this.dragX = rubber(grabBaseX + rawDx * sc);
      this.dragY = rubber(grabBaseY + rawDy * sc);
      const [vx, vy] = sampleVel();
      this.bodyTilt.to = clamp(vx * 0.016 + this.dragX * 0.14, -18, 18);
      this.headX.to = clamp(-vx * 0.012 - this.dragX * 0.08, -14, 14);
      this.headTilt.to = clamp(-vx * 0.018, -15, 15);
      this.armLBend.to = clamp(-vx * 0.022 + vy * 0.015, -22, 22);
      this.armRBend.to = clamp(vx * 0.022 + vy * 0.015, -22, 22);
      this.antLBend.to = clamp(-vx * 0.018, -14, 14);
      this.antRBend.to = clamp(-vx * 0.018, -14, 14);
      this.ptrX = clamp(this.dragX / 48, -1, 1);
      this.ptrY = clamp(this.dragY / 48, -1, 1);
      this.lastPtrAt = this.t;
    });

    const endPointer = (e) => {
      if (e.pointerId !== activeId) return;
      activeId = null;
      if (this.btn.hasPointerCapture?.(e.pointerId)) this.btn.releasePointerCapture(e.pointerId);
      if (this.dragging) {
        const [vx, vy] = sampleVel();
        const dx = this.dragX, dy = this.dragY;
        this.dragging = false;
        this.btn.classList.remove('dragging');
        this.suppressClick = true;
        setTimeout(() => { this.suppressClick = false; }, 0);
        // Velocity handoff: seed spring position & velocity directly from release
        this.bodyX.x = dx; this.bodyY.x = dy;
        this.bodyX.v = vx * 0.85; this.bodyY.v = vy * 0.85;
        this.bodyX.to = 0; this.bodyY.to = 0;
        this.dragX = 0; this.dragY = 0;
        this.bodySq.to = 1;
        this.headX.to = 0; this.headY.to = 0;
        this.onStateChange(this.state, true);
        if (!fx.calm && Math.hypot(vx, vy) > 280) {
          const c = at(this.btn, 0.5, 0.48);
          const ang = Math.atan2(-vy, -vx);
          this.fxLines(c.x, c.y, { n: 5, dir: ang, len: 44, spread: 26, life: 0.28 });
          this.radarWave(c.x, c.y, 44, 118, 0.36, 1.8);
        }
        this.emit('robot:dragend', { x: Math.round(dx), y: Math.round(dy), vx: Math.round(vx), vy: Math.round(vy) });
      } else {
        this.bodySq.to = 1;
        this.bodyY.to = 0;
        this.headY.to = 0;
        if (this.state === 'idle') {
          this.headTilt.to = 0;
          this.armLAng.to = 0;
          this.armRAng.to = 0;
          this.armLBend.to = 0;
          this.armRBend.to = 0;
        }
      }
    };
    for (const ev of ['pointerup', 'pointercancel']) this.btn.addEventListener(ev, endPointer);
    this.btn.addEventListener('click', () => {
      if (this.suppressClick) { this.suppressClick = false; return; }
      this.pulse();
    });
    this.scheduleBlink();
    this.scheduleGlance();
    if (!fx.calm) this.boot(true);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._onMove) window.removeEventListener('pointermove', this._onMove);
  }

  setMotionPaused(paused) {
    const next = !!paused;
    if (this.motionPaused === next) return;
    this.motionPaused = next;
    if (next) this.setAttribute('paused', ''); else this.removeAttribute('paused');
    this.emit('robot:motion', { paused: this.motionPaused });
  }

  boot(silent = false) {
    const b = ++this.bootSeq;
    if (fx.calm) {
      this.visorOpen.x = 1; this.visorOpen.to = 1;
      this.hudDraw.x = 1; this.hudDraw.to = 1;
      this.coreScale.x = 1; this.coreScale.to = 1;
      return;
    }
    this.visorOpen.x = 0.05;
    this.visorOpen.to = 1;
    this.hudDraw.x = 0;
    this.hudDraw.to = 0;
    this.coreScale.x = 0.72;
    this.coreScale.to = 1.12;
    this.blink.x = 0.08;
    this.antLBend.v = -110;
    this.antRBend.v = 110;
    this.frame(0);
    later(90, () => {
      if (b !== this.bootSeq || !this.isConnected) return;
      this.hudDraw.to = 1;
      this.coreScale.to = 1;
      const c = at(this.btn, 0.5, 0.46);
      this.radarWave(c.x, c.y, 56, 132, 0.42, 1.8);
    });
    later(220, () => {
      if (b !== this.bootSeq || !this.isConnected) return;
      const c = at(this.btn, 0.5, 0.64);
      this.fxTicks(c.x - 72, c.y - 96, { dir: -2.4, n: 3, r: 6, len: 12 });
      this.fxTicks(c.x + 72, c.y - 96, { dir: -0.7, n: 3, r: 6, len: 12 });
    });
    if (!silent) this.emit('robot:boot', { state: this.state });
  }

  scheduleBlink() {
    later(2400 + Math.random() * 2400, () => {
      if (!this.isConnected) return;
      if (this.state !== 'sleep' && this.state !== 'wave' && !fx.calm && !this.motionPaused) {
        this.blink.x = 0.06;
        if (Math.random() < 0.28) {
          later(190, () => { if (this.isConnected && this.state !== 'sleep' && !this.motionPaused) this.blink.x = 0.06; });
        }
      }
      this.scheduleBlink();
    });
  }

  scheduleGlance() {
    later(2200 + Math.random() * 2600, () => {
      if (!this.isConnected) return;
      if (this.state === 'idle' && !fx.calm && !this.motionPaused && this.t - this.lastPtrAt > 2.5) {
        this.autoLookX = (Math.random() - 0.5) * 1.1;
        this.autoLookY = (Math.random() - 0.5) * 0.6;
      }
      this.scheduleGlance();
    });
  }

  fxPalette() {
    const s = SHELLS[this.shell] || SHELLS.titanium;
    const isAlert = this.state === 'alert';
    const base = s.fx || SHELLS.titanium.fx;
    return isAlert ? { ...base, line: '#ff4d79', accent: '#ff4d79' } : base;
  }

  applyShell() {
    const s = SHELLS[this.shell] || SHELLS.titanium;
    const isAlert = this.state === 'alert';
    this.style.setProperty('--robot-shell', s.shell);
    this.style.setProperty('--robot-shade', s.shade);
    this.style.setProperty('--robot-hi', s.hi);
    this.style.setProperty('--robot-cobalt', s.cobalt);
    this.style.setProperty('--robot-ink', s.ink);
    this.style.setProperty('--robot-visor', s.visor);
    this.style.setProperty('--robot-sh-outer', s.shOuter);
    this.style.setProperty('--robot-sh-inner', s.shInner);
    this.style.setProperty('--robot-cyan', isAlert ? '#ff4d79' : s.cyan);
    this.style.setProperty('--robot-core', isAlert ? '#ff4d79' : s.core);
  }

  setFaceMode(mode) {
    const happy = mode === 'happy';
    const alert = mode === 'alert';
    const sleep = mode === 'sleep';
    const normal = !happy && !alert && !sleep;
    this.eyeL.setAttribute('opacity', normal ? '1' : '0');
    this.eyeR.setAttribute('opacity', normal ? '1' : '0');
    this.eyesHappy.setAttribute('opacity', happy ? '1' : '0');
    this.eyesAlert.setAttribute('opacity', alert ? '1' : '0');
    this.eyesSleep.setAttribute('opacity', sleep ? '1' : '0');
    this.blushL.setAttribute('opacity', happy && this.shell === 'studio' ? '0.75' : '0');
    this.blushR.setAttribute('opacity', happy && this.shell === 'studio' ? '0.75' : '0');
  }

  onStateChange(st, silent = false) {
    this.applyShell();
    const isStudio = this.shell === 'studio';
    this.scanBeam.setAttribute('opacity', st === 'scan' ? '1' : '0');
    this.hudBrackets.setAttribute('opacity', st === 'sleep' ? '0.18' : '0.85');

    if (st === 'sleep') {
      this.setFaceMode('sleep');
      this.mouthW.to = 12; this.mouthY.to = 4; this.mouthC.to = 6;
      this.bodyX.to = 0; this.bodyTilt.to = 2;
      this.headTilt.to = 6; this.headY.to = 5;
      this.armLAng.to = -6; this.armRAng.to = 6;
      this.armLBend.to = -4; this.armRBend.to = -4;
      this.coreScale.to = 0.86;
      this.coreRpm = 0;
    } else if (st === 'alert') {
      this.setFaceMode('alert');
      this.mouthW.to = 22; this.mouthY.to = 8; this.mouthC.to = 0;
      this.blink.to = 1;
      this.bodyX.to = 0; this.bodyTilt.to = 0;
      this.headTilt.to = -3; this.headY.to = -2;
      this.armLAng.to = 24; this.armRAng.to = -24;
      this.armLBend.to = 14; this.armRBend.to = 14;
      this.coreScale.to = 1.12;
      this.coreRpm = 140;
      if (!silent) {
        this.bodySq.x = 0.86;
        this.hudDraw.x = 0.15; this.hudDraw.to = 1;
        const c = at(this.btn, 0.5, 0.46);
        this.radarWave(c.x, c.y, 64, 142, 0.42, 2.2);
        this.fxTicks(c.x - 84, c.y - 64, { dir: -2.4, n: 3, r: 6, len: 14 });
        this.fxTicks(c.x + 84, c.y - 64, { dir: -0.7, n: 3, r: 6, len: 14 });
        if (isStudio) this.radarWave(c.x, c.y, 44, 112, 0.36, 1.8);
      }
    } else if (st === 'wave') {
      this.setFaceMode('happy');
      this.mouthW.to = 26; this.mouthY.to = -2; this.mouthC.to = 28;
      this.blink.to = 1;
      this.bodyX.to = -6; this.bodyTilt.to = -5;
      this.headTilt.to = -9; this.headY.to = -3;
      this.armLAng.to = 12; this.armLBend.to = 8;
      this.armRAng.to = -88; this.armRBend.to = 8;
      this.coreScale.to = 1.08;
      this.coreRpm = 48;
      if (!silent) {
        this.bodyY.v = -160;
        this.bodySq.x = 1.12;
        const c = at(this.btn, 0.94, 0.28);
        this.radarWave(c.x, c.y, 10, 38, 0.38, 1.6);
        this.fxKira(c.x + 14, c.y - 14, { r: 14, life: 0.65 });
        if (isStudio) this.radarWave(c.x, c.y, 18, 56, 0.34, 1.6);
      }
    } else if (st === 'scan') {
      this.setFaceMode('normal');
      this.mouthW.to = 16; this.mouthY.to = 4; this.mouthC.to = 8;
      this.blink.to = 0.62;
      this.bodyX.to = 0; this.bodyTilt.to = 0;
      this.headTilt.to = 0; this.headY.to = 0;
      this.armLAng.to = 12; this.armRAng.to = -12;
      this.armLBend.to = 8; this.armRBend.to = 8;
      this.coreScale.to = 1.05;
      this.coreRpm = 72;
      if (!silent) {
        this.hudDraw.x = 0; this.hudDraw.to = 1;
        const c = at(this.btn, 0.5, 0.32);
        this.radarWave(c.x, c.y, 52, 128, 0.46, 1.8);
        this.fxLines(c.x - 96, c.y, { n: 3, dir: Math.PI, len: 34, spread: 14, life: 0.28 });
        this.fxLines(c.x + 96, c.y, { n: 3, dir: 0, len: 34, spread: 14, life: 0.28 });
        if (isStudio) this.radarWave(c.x, c.y, 36, 96, 0.36, 1.6);
      }
    } else if (st === 'overdrive') {
      this.setFaceMode('normal');
      this.mouthW.to = 28; this.mouthY.to = -4; this.mouthC.to = 34;
      this.blink.to = 1.14;
      this.bodyX.to = 0; this.bodyTilt.to = 0;
      this.headTilt.to = 0; this.headY.to = -4;
      this.armLAng.to = 36; this.armRAng.to = -36;
      this.armLBend.to = 14; this.armRBend.to = 14;
      this.coreScale.to = 1.18;
      this.coreRpm = 240;
      if (!silent) {
        this.bodyY.v = -240;
        this.bodySq.x = 1.16;
        const c = at(this.btn, 0.5, 0.5);
        this.radarWave(c.x, c.y, 68, 156, 0.44, 2.2);
        this.radarWave(c.x, c.y, 48, 124, 0.36, 1.6);
        this.fxShards(c.x - 72, c.y + 12, { n: 5, speed: 220, size: 6.5, life: 0.75, dir: Math.PI, arc: 1.6, grav: 260 });
        this.fxShards(c.x + 72, c.y + 12, { n: 5, speed: 220, size: 6.5, life: 0.75, dir: 0, arc: 1.6, grav: 260 });
        this.fxLines(c.x - 92, c.y, { n: 4, dir: -Math.PI / 2, len: 54, spread: 18, life: 0.35 });
        this.fxLines(c.x + 92, c.y, { n: 4, dir: -Math.PI / 2, len: 54, spread: 18, life: 0.35 });
      }
    } else {
      this.setFaceMode('normal');
      this.mouthW.to = 22; this.mouthY.to = 0; this.mouthC.to = 22;
      this.blink.to = 1;
      this.bodyX.to = 0; this.bodyTilt.to = 0;
      this.headTilt.to = 0; this.headY.to = 0;
      this.armLAng.to = 0; this.armRAng.to = 0;
      this.armLBend.to = 0; this.armRBend.to = 0;
      this.coreScale.to = 1;
      this.coreRpm = 28;
    }
    if (!silent) this.emit('robot:state', { state: st });
  }

  pulse() {
    const n = ++this.seq;
    const isStudio = this.shell === 'studio';
    this.airborne = true;
    this.btn.classList.add('inv');
    later(90, () => this.btn.classList.remove('inv'));

    this.bodyY.v = -330;
    this.bodySq.x = 1.20;
    this.bodySq.to = 1;
    this.headSq.x = 1.15;
    this.headY.v = -140;
    this.coreScale.x = 1.34;
    this.armLAng.x = 44;
    this.armRAng.x = -44;
    this.armLBend.x = 18;
    this.armRBend.x = 18;
    this.antLBend.v = -180;
    this.antRBend.v = -180;

    const c = at(this.btn, 0.5, 0.48);
    this.radarWave(c.x, c.y, 64, 154, 0.42, 2.2);
    this.radarWave(c.x, c.y, 44, 120, 0.34, 1.6);
    this.fxLines(c.x - 86, c.y - 12, { n: 4, dir: Math.PI, len: 48, spread: 24, life: 0.32 });
    this.fxLines(c.x + 86, c.y - 12, { n: 4, dir: 0, len: 48, spread: 24, life: 0.32 });
    this.fxShards(c.x - 68, c.y + 18, { n: 4, speed: 200, size: 6, life: 0.7, dir: Math.PI + 0.3, arc: 1.4, grav: 320 });
    this.fxShards(c.x + 68, c.y + 18, { n: 4, speed: 200, size: 6, life: 0.7, dir: -0.3, arc: 1.4, grav: 320 });
    this.fxTicks(c.x - 78, c.y - 82, { dir: -2.3, n: 3, r: 8, len: 16 });
    this.fxTicks(c.x + 78, c.y - 82, { dir: -0.8, n: 3, r: 8, len: 16 });
    if (fx.calm) {
      this.airborne = false;
    } else {
      later(230, () => {
        if (n !== this.seq || !this.airborne) return;
        this.onLand(c);
      });
    }

    this.emit('robot:pulse', { state: this.state });
  }

  onLand(c) {
    this.airborne = false;
    this.bodySq.x = 0.82;
    this.headSq.x = 0.86;
    this.headY.v = 110;
    this.armLBend.x = -12;
    this.armRBend.x = -12;
    this.antLBend.v = 140;
    this.antRBend.v = 140;
    this.floorWave(c.x, c.y + 122, 42, 108, 0.38);
    this.fxLines(c.x - 74, c.y + 112, { n: 4, dir: Math.PI, len: 38, spread: 10, life: 0.28 });
    this.fxLines(c.x + 74, c.y + 112, { n: 4, dir: 0, len: 38, spread: 10, life: 0.28 });
    this.fxKira(c.x + 96, c.y - 108, { r: 13, life: 0.6 });
  }

  fxLines(x, y, opts) {
    if (fx.calm) return;
    const pal = this.fxPalette();
    const { n = 4, dir = 0, len = 40, spread = 18, life = 0.3 } = opts;
    for (let i = 0; i < n; i++) {
      const o = fx.rnd(-spread, spread), l = len * fx.rnd(0.55, 1.25), d = fx.rnd(0, 0.22), w = fx.rnd(1.1, 2.4);
      const p = persist((_, t) => {
        const k = clamp(t / life, 0, 1);
        if (k >= 1) { p.dead = true; return; }
        const kk = clamp((k - d) / (1 - d));
        if (kk <= 0) return;
        const a = 1 - (1 - kk) ** 3, b = kk ** 3;
        const px = x - Math.sin(dir) * o, py = y + Math.cos(dir) * o;
        const g = fx.g;
        g.strokeStyle = pal.line;
        g.lineWidth = w * (1 - b);
        g.beginPath();
        g.moveTo(px + Math.cos(dir) * l * b * 1.4, py + Math.sin(dir) * l * b * 1.4);
        g.lineTo(px + Math.cos(dir) * l * (0.2 + a * 1.2), py + Math.sin(dir) * l * (0.2 + a * 1.2));
        g.stroke();
      });
    }
  }

  fxTicks(x, y, opts) {
    if (fx.calm) return;
    const pal = this.fxPalette();
    const { n = 3, r = 16, len = 9, dir = -0.9, life = 0.4, fan = 0.42 } = opts;
    const p = persist((_, t) => {
      const k = clamp(t / life, 0, 1);
      if (k >= 1) { p.dead = true; return; }
      const a = 1 - (1 - clamp(k / 0.5)) ** 3, b = clamp((k - 0.4) / 0.6) ** 3;
      const g = fx.g;
      g.fillStyle = pal.accent;
      g.beginPath();
      for (let i = 0; i < n; i++) {
        const an = dir + (i - (n - 1) / 2) * fan, r0 = r + len * b * 1.25, r1 = r + len * a * 1.25, hw = 0.07 + 2.2 / (r1 + 8);
        if (r1 - r0 < 0.6) continue;
        g.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0);
        g.lineTo(x + Math.cos(an - hw) * r1, y + Math.sin(an - hw) * r1);
        g.lineTo(x + Math.cos(an + hw) * r1, y + Math.sin(an + hw) * r1);
        g.closePath();
      }
      g.fill();
    });
  }

  fxShards(x, y, opts) {
    if (fx.calm) return;
    const pal = this.fxPalette();
    const { n = 4, speed = 190, size = 5, life = 0.7, dir = -Math.PI / 2, arc = Math.PI, grav = 320 } = opts;
    for (let i = 0; i < n; i++) {
      const a = dir + fx.rnd(-arc, arc) / 2, v = speed * fx.rnd(0.5, 1.15), s = size * fx.rnd(0.6, 1.35), spin = fx.rnd(-7, 7);
      const pts = [[-1.4, 0.1], [-0.6, -0.7], [1.2, -0.45], [1.5, 0.15], [0.4, 0.75]].map(([px, py]) => [px * fx.rnd(0.8, 1.2), py * fx.rnd(0.8, 1.2)]);
      const dur = life * fx.rnd(0.7, 1);
      const p = persist((_, t) => {
        const k = clamp(t / dur, 0, 1);
        if (k >= 1) { p.dead = true; return; }
        const px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + grav * t * t;
        const sc = s * (1 - clamp((k - 0.6) / 0.4) ** 3);
        const g = fx.g;
        g.translate(px, py); g.rotate(spin * t + a);
        const path = new Path2D();
        pts.forEach(([u, w], q) => path[q ? 'lineTo' : 'moveTo'](u * sc, w * sc));
        path.closePath();
        g.lineWidth = 2.2; g.strokeStyle = pal.line; g.stroke(path);
        g.fillStyle = pal.fill; g.fill(path);
      });
    }
  }

  fxKira(x, y, opts) {
    if (fx.calm) return;
    const pal = this.fxPalette();
    const { r = 12, life = 0.6 } = opts;
    const p = persist((_, t) => {
      const k = clamp(t / life, 0, 1);
      if (k >= 1) { p.dead = true; return; }
      const s = r * Math.sin(k * Math.PI) ** 0.6, q = s * 0.16, path = new Path2D();
      const g = fx.g;
      g.translate(x, y); g.rotate(Math.sin(t * 3) * 0.2);
      path.moveTo(0, -s); path.quadraticCurveTo(q, -q, s * 0.7, 0); path.quadraticCurveTo(q, q, 0, s);
      path.quadraticCurveTo(-q, q, -s * 0.7, 0); path.quadraticCurveTo(-q, -q, 0, -s);
      g.fillStyle = pal.fill; g.fill(path);
      g.strokeStyle = pal.accent; g.lineWidth = 2; g.stroke(path);
    });
  }

  radarWave(x, y, r0, r1, life = 0.42, w = 1.8) {
    if (fx.calm) return;
    const pal = this.fxPalette();
    const p = persist((_, t) => {
      const k = clamp(t / life, 0, 1);
      if (k >= 1) { p.dead = true; return; }
      const ease = 1 - (1 - k) ** 3;
      const r = r0 + (r1 - r0) * ease;
      const lw = w * (1 - k);
      if (lw <= 0.15) return;
      const g = fx.g;
      g.strokeStyle = pal.line;
      g.lineWidth = lw;
      g.globalAlpha = 0.85 * (1 - k);
      g.beginPath();
      g.arc(x, y, r, 0, fx.TAU);
      g.stroke();
    }, this.back);
  }

  floorWave(x, y, rx0, rx1, life = 0.38) {
    if (fx.calm) return;
    const p = persist((_, t) => {
      const k = clamp(t / life, 0, 1);
      if (k >= 1) { p.dead = true; return; }
      const ease = 1 - (1 - k) ** 3;
      const rx = rx0 + (rx1 - rx0) * ease;
      const ry = rx * 0.18;
      const lw = 2.0 * (1 - k);
      if (lw <= 0.15) return;
      const g = fx.g;
      const pal = this.fxPalette();
      g.strokeStyle = pal.line;
      g.lineWidth = lw;
      g.globalAlpha = 0.8 * (1 - k);
      g.beginPath();
      g.ellipse(x, y, rx, ry, 0, 0, fx.TAU);
      g.stroke();
    }, this.back);
  }

  frame(dt) {
    const activeDt = this.motionPaused ? 0 : dt;
    this.t += activeDt;
    const st = this.state;
    const calm = fx.calm || this.motionPaused;

    // Gaze target: pointer when active, else autonomous curious glance or scan sweep
    let gx = 0, gy = 0;
    if (st === 'sleep') {
      gx = 0; gy = 0.35;
    } else if (st === 'scan' && !calm) {
      gx = Math.sin(this.t * 2.4) * 0.85;
      gy = Math.cos(this.t * 1.2) * 0.15;
    } else if (this.t - this.lastPtrAt < 2.5) {
      gx = this.ptrX; gy = this.ptrY;
    } else if (!calm) {
      gx = this.autoLookX; gy = this.autoLookY;
    }

    this.lookX.to = gx;
    this.lookY.to = gy;
    if (st === 'idle' || st === 'scan') {
      this.headTilt.to = gx * 6.5;
      this.bodyTilt.to = gx * 2.4;
      this.bodyX.to = gx * 3.5;
    }

    const lx = this.lookX.step(activeDt);
    const ly = this.lookY.step(activeDt);
    const bx = this.bodyX.step(activeDt);
    const by = this.bodyY.step(activeDt);
    const bsq = clamp(this.bodySq.step(activeDt), 0.72, 1.32);
    const bt = this.bodyTilt.step(activeDt);

    if (this.airborne && this.prevBodyY < -4 && by >= -1 && this.bodyY.v > 0) {
      this.onLand(at(this.btn, 0.5, 0.48));
    }
    this.prevBodyY = by;

    // Figure-8 magnetic levitation + subtle torso breathing (paused cleanly during 1:1 drag)
    const floatFreq = st === 'sleep' ? 1.15 : st === 'overdrive' ? 4.2 : 2.0;
    const floatAmp = st === 'overdrive' ? 7.5 : st === 'sleep' ? 3.5 : 5.5;
    const floatY = calm || this.dragging ? 0 : Math.sin(this.t * floatFreq) * floatAmp + Math.sin(this.t * floatFreq * 0.5) * 1.5;
    const floatX = calm || this.dragging ? 0 : Math.sin(this.t * floatFreq * 0.5) * (st === 'sleep' ? 1.5 : 3.2);
    const floatVelY = calm || this.dragging ? 0 : Math.cos(this.t * floatFreq) * floatAmp * floatFreq;
    const breathSq = calm ? 1 : 1 + Math.sin(this.t * floatFreq - 0.6) * 0.016;
    this.lastHoverX = floatX;
    this.lastHoverY = floatY;

    const totalX = this.dragging ? this.dragX : floatX + bx;
    const totalY = this.dragging ? this.dragY : floatY + by;
    // Head follows body velocity with spring lag + counter-sway
    const hy = this.headY.step(activeDt) + this.bodyY.v * 0.018;
    const hx = this.headX.step(activeDt) - floatX * 0.25;
    const ht = this.headTilt.step(activeDt) - floatX * 0.45;
    const hsq = clamp(this.headSq.step(activeDt), 0.76, 1.28);
    const bl = Math.max(0.06, this.blink.step(activeDt));
    const cs = this.coreScale.step(activeDt);
    const vo = clamp(this.visorOpen.step(activeDt), 0.04, 1.15);
    const hd = clamp(this.hudDraw.step(activeDt), 0, 1);

    // Air-resistance arm lag + dynamic Bezier flexing
    const airLag = clamp(-(this.bodyY.v * 0.045 + floatVelY * 0.35), -14, 14);
    if (st === 'wave' && !calm) {
      const wavePhase = this.t * 7.2;
      this.armRAng.to = -88 + Math.sin(wavePhase) * 13;
      this.armRBend.to = 6 + Math.sin(wavePhase - 0.9) * 21;
      this.armLAng.to = 12 + Math.sin(this.t * 2.0) * 3 + airLag * 0.4;
      this.armLBend.to = 6 + Math.sin(this.t * 2.0 - 0.7) * 5;
    } else if (st === 'overdrive' && !calm) {
      this.armLAng.to = 36 + Math.sin(this.t * 13) * 7;
      this.armRAng.to = -36 - Math.sin(this.t * 13) * 7;
      this.armLBend.to = 12 + Math.sin(this.t * 13 - 0.8) * 9;
      this.armRBend.to = 12 + Math.sin(this.t * 13 - 0.8) * 9;
    } else if (st === 'idle' && !calm && !this.dragging) {
      this.armLAng.to = Math.sin(this.t * 1.9) * 3.5 + airLag * 0.55;
      this.armRAng.to = Math.sin(this.t * 1.9 + 0.5) * -3.5 - airLag * 0.55;
      this.armLBend.to = Math.sin(this.t * 1.9 - 0.8) * 5 + airLag * 0.45;
      this.armRBend.to = Math.sin(this.t * 1.9 - 0.3) * 5 + airLag * 0.45;
    }

    const al = this.armLAng.step(activeDt);
    const ar = this.armRAng.step(activeDt);
    const alb = this.armLBend.step(activeDt);
    const arb = this.armRBend.step(activeDt);

    // Antennas flex smoothly from head tilt velocity + vertical bounce
    const antDrive = -this.headTilt.v * 0.08 - this.bodyY.v * 0.025;
    this.antLBend.to = (calm ? 0 : Math.sin(this.t * 2.6) * 2.2) + antDrive;
    this.antRBend.to = (calm ? 0 : -Math.sin(this.t * 2.6 + 0.4) * 2.2) - antDrive;
    const antLB = this.antLBend.step(activeDt);
    const antRB = this.antRBend.step(activeDt);

    // Update curved Bezier paths for arms & antennas + tip emitter nodes
    const [lMain, lShade] = armPaths(-1, alb);
    const [rMain, rShade] = armPaths(1, arb);
    this.armLMain.setAttribute('d', lMain);
    this.armLFill.setAttribute('d', lMain);
    this.armLClip.setAttribute('d', lMain);
    this.armLShade.setAttribute('d', lShade);
    this.armRMain.setAttribute('d', rMain);
    this.armRFill.setAttribute('d', rMain);
    this.armRClip.setAttribute('d', rMain);
    this.armRShade.setAttribute('d', rShade);

    const antL = antGeom(-1, antLB);
    const antR = antGeom(1, antRB);
    this.antLPath.setAttribute('d', antL.d);
    this.antRPath.setAttribute('d', antR.d);
    this.antTipL.setAttribute('cx', antL.tipX.toFixed(1));
    this.antTipL.setAttribute('cy', antL.tipY.toFixed(1));
    this.antTipR.setAttribute('cx', antR.tipX.toFixed(1));
    this.antTipR.setAttribute('cy', antR.tipY.toFixed(1));

    // Smooth spring-interpolated mouth curve
    const mw = this.mouthW.step(activeDt);
    const my = this.mouthY.step(activeDt);
    const mc = this.mouthC.step(activeDt);
    this.mouth.setAttribute('d', `M${(200 - mw).toFixed(1)} ${(130 + my).toFixed(1)} Q200 ${(130 + my + mc).toFixed(1)} ${(200 + mw).toFixed(1)} ${(130 + my).toFixed(1)}`);

    // Volume-preserving squash & stretch around bottom-center of body (200, 368)
    const totSq = bsq * breathSq;
    const bsx = 1 / Math.sqrt(totSq);
    this.bodyG.setAttribute(
      'transform',
      `translate(${(200 + totalX).toFixed(2)} ${(368 + totalY).toFixed(2)}) rotate(${bt.toFixed(2)}) scale(${bsx.toFixed(3)} ${totSq.toFixed(3)}) translate(-200 -368)`
    );

    // Grounded shadow responds inversely to height & tracks horizontal sway
    const heightFactor = clamp(1 - (-totalY) * 0.018, 0.45, 1.22);
    const shX = totalX + bt * 1.4;
    this.shadowG.setAttribute(
      'transform',
      `translate(${(200 + shX).toFixed(2)} 394) scale(${(heightFactor * (1 + (1 - bsq) * 0.28)).toFixed(3)} ${heightFactor.toFixed(3)}) translate(-200 -394)`
    );

    // Head group with independent squash & vertical/horizontal lag
    const hsx = 1 / Math.sqrt(hsq);
    this.headG.setAttribute(
      'transform',
      `translate(${(200 + hx).toFixed(2)} ${(192 + hy).toFixed(2)}) rotate(${ht.toFixed(2)}) scale(${hsx.toFixed(3)} ${hsq.toFixed(3)}) translate(-200 -192)`
    );

    // 2.5D parallax across ears, visor, glint, reticle, and face
    const earShift = lx * 5.5;
    const earScaleL = clamp(1 - lx * 0.08, 0.86, 1.08);
    const earScaleR = clamp(1 + lx * 0.08, 0.86, 1.08);
    this.earL.setAttribute('transform', `translate(${(74 + earShift).toFixed(2)} 112) scale(${earScaleL.toFixed(3)} 1) translate(-74 -112)`);
    this.earR.setAttribute('transform', `translate(${(326 + earShift).toFixed(2)} 112) scale(${earScaleR.toFixed(3)} 1) translate(-326 -112)`);

    this.visorG.setAttribute('transform', `translate(${(lx * 7.5).toFixed(2)} ${(ly * 4.5).toFixed(2)})`);
    this.visorScreen.setAttribute('transform', `translate(200 112) scale(1 ${vo.toFixed(3)}) translate(-200 -112)`);
    this.glint.setAttribute('transform', `translate(${(-lx * 4).toFixed(2)} ${(-ly * 2.5).toFixed(2)})`);
    this.faceG.setAttribute('transform', `translate(${(lx * 9.5).toFixed(2)} ${(ly * 6.5).toFixed(2)})`);

    // SVG stroke-dashoffset draw-on for HUD corner brackets
    const dashOff = (1 - hd).toFixed(3);
    for (const p of this.hudPaths) {
      p.style.strokeDasharray = '1';
      p.style.strokeDashoffset = dashOff;
    }

    // Volume-preserving eye blink
    const eyeW = 1 + (1 - Math.min(1, bl)) * 0.22;
    this.eyeL.setAttribute('transform', `translate(160 100) scale(${eyeW.toFixed(3)} ${bl.toFixed(3)}) translate(-160 -100)`);
    this.eyeR.setAttribute('transform', `translate(240 100) scale(${eyeW.toFixed(3)} ${bl.toFixed(3)}) translate(-240 -100)`);

    // Shoulder rotation (forearm flex is handled organically by armPaths)
    this.armL.setAttribute('transform', `rotate(${al.toFixed(2)} 124 234)`);
    this.armR.setAttribute('transform', `rotate(${ar.toFixed(2)} 276 234)`);

    // Counter-rotating chest reactor rings + pulse
    if (!calm) this.coreAngle = (this.coreAngle + activeDt * this.coreRpm * 6) % 360;
    const pulse = calm ? 1 : 1 + Math.sin(this.t * (st === 'overdrive' ? 12 : 3.1)) * (st === 'overdrive' ? 0.09 : 0.035);
    const cTot = cs * pulse;
    this.coreG.setAttribute('transform', `translate(200 268) scale(${cTot.toFixed(3)}) translate(-200 -268)`);
    this.coreRingOuter.setAttribute('transform', `rotate(${this.coreAngle.toFixed(1)} 200 268)`);

    // Ear telemetry equalizer bars
    const eqSpeed = st === 'overdrive' ? 14 : st === 'alert' ? 10 : st === 'scan' ? 7 : 3.2;
    for (let i = 0; i < 3; i++) {
      const w = st === 'sleep' ? 0.35 : calm ? 1 : 0.55 + 0.65 * Math.abs(Math.sin(this.t * eqSpeed + i * 1.1));
      this.eqL[i].setAttribute('transform', `translate(62.25 0) scale(${w.toFixed(2)} 1) translate(-62.25 0)`);
      this.eqR[i].setAttribute('transform', `translate(337.75 0) scale(${w.toFixed(2)} 1) translate(-337.75 0)`);
    }

    // Thruster chevrons visible only during overdrive or upward jump thrust
    const thrustOn = !calm && (st === 'overdrive' || this.bodyY.v < -35);
    this.thrusters.setAttribute('opacity', thrustOn ? (0.7 + 0.3 * Math.sin(this.t * 28)).toFixed(2) : '0');
    if (thrustOn) {
      const ts = 0.9 + 0.18 * Math.sin(this.t * 32);
      this.thrusters.setAttribute('transform', `translate(200 368) scale(1 ${ts.toFixed(2)}) translate(-200 -368)`);
    }

    // Volumetric scan beam sweep
    if (st === 'scan' && !calm) {
      const sy = 50 + ((this.t * 95) % 116);
      this.scanBeam.setAttribute('transform', `translate(0 ${(sy - 50).toFixed(1)})`);
    }

    // Emit live telemetry snapshot for host console
    this.telemetry = {
      state: st,
      rpm: calm ? 0 : this.coreRpm,
      gazeX: Number(lx.toFixed(2)),
      gazeY: Number(ly.toFixed(2)),
      velY: Math.round(this.bodyY.v),
    };
  }
}

fx.define('kinetix-robot', KinetixRobot);
}

// >>> kinetix core (copied from core.js by tools/build.mjs: edit core.js, not this block)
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
