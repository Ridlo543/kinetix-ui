// Kinetix UI Documentation & Component Browser Application
(() => {
  const { CATEGORIES, COMPONENTS, PRIMITIVES } = window.KINETIX_DOCS;
  const ORDERED_IDS = CATEGORIES.flatMap((c) => c.items);

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function highlightCode(raw) {
    const escaped = esc(raw);
    return escaped
      .replace(/(&lt;!--[\s\S]*?--&gt;|\/\/[^\n]*)/g, '<span class="tok-cmt">$1</span>')
      .replace(/(&lt;\/?)([a-zA-Z0-9-]+)([\s\S]*?)(\/?&gt;)/g, (_, open, tag, attrs, close) => {
        const hiAttrs = attrs.replace(/([a-zA-Z0-9:-]+)(=)(&quot;[^&]*&quot;)/g, '<span class="tok-attr">$1</span>$2<span class="tok-str">$3</span>');
        return `<span class="tok-tag">${open}${tag}</span>${hiAttrs}<span class="tok-tag">${close}</span>`;
      });
  }

  async function copyText(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = Object.assign(document.createElement('textarea'), { value: text });
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    if (btn) {
      const prev = btn.textContent;
      btn.textContent = 'Copied ✓';
      setTimeout(() => { btn.textContent = prev; }, 1400);
    }
  }

  function buildAgentPrompt(comp) {
    const fileUrl = new URL(`${comp.id}/${comp.id}.js`, location.href).href;
    const skillUrl = new URL('skills/kinetix-ui/SKILL.md', location.href).href;
    return [
      `Add the Kinetix ${comp.name} component to my app. It is a single JavaScript file with no dependencies that defines <${comp.tag}>.`,
      `1. Download ${fileUrl} and save it as ${comp.id}.js. Do not rewrite or split it.`,
      `2. Load it with a plain <script src="${comp.id}.js"></script> tag (not type="module").`,
      `3. Example markup:\n${comp.codeHtml}`,
      `4. Effects draw on one fixed canvas over the page and disable automatically for prefers-reduced-motion. Customize via --kx-* CSS variables or ::part() hooks.`,
      `Skill reference: ${skillUrl}`,
    ].join('\n');
  }

  function renderCodeBlock(code, label = 'HTML', standalone = false) {
    const id = 'cb-' + Math.random().toString(36).slice(2, 8);
    return `<div class="code-pane${standalone ? ' standalone' : ''}">
      <div class="code-head">
        <span>${esc(label)}</span>
        <button class="copy-code-btn" type="button" data-copy-id="${id}">Copy</button>
      </div>
      <pre class="code-pre" translate="no"><code id="${id}">${highlightCode(code)}</code></pre>
    </div>`;
  }

  function renderApiTable(headers, rows) {
    if (!rows || !rows.length) return '';
    return `<div class="api-table-wrap">
      <table class="api-table">
        <thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map((r) => `<tr>${r.map((cell, idx) => {
          if (idx === 0) return `<td><code class="api-code" translate="no">${esc(cell)}</code></td>`;
          if (idx === 1 && headers.length >= 3) return `<td><span class="api-type" translate="no">${esc(cell)}</span></td>`;
          if (idx === 2 && headers.length === 4) return `<td><span class="api-type" translate="no">${esc(cell)}</span></td>`;
          return `<td>${esc(cell)}</td>`;
        }).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>`;
  }

  function renderSidebarHtml(activeRoute, filter = '') {
    const q = filter.trim().toLowerCase();
    const guides = [
      { route: 'overview', label: 'Introduction' },
      { route: 'installation', label: 'Installation' },
      { route: 'frameworks', label: 'Frameworks & TypeScript' },
      { route: 'theming', label: 'Theming & Tokens' },
      { route: 'primitives', label: 'Static Primitives', badge: '17' },
      { route: 'agents', label: 'Agent & LLM Guide' },
    ];
    const guideLinks = guides
      .filter((g) => !q || g.label.toLowerCase().includes(q))
      .map((g) => `<li><a class="nav-link" href="#${g.route}"${activeRoute === g.route ? ' aria-current="page"' : ''}><span>${esc(g.label)}</span>${g.badge ? `<span class="nav-tag">${g.badge}</span>` : ''}</a></li>`)
      .join('');

    const catHtml = CATEGORIES.map((cat) => {
      const items = cat.items
        .map((id) => COMPONENTS[id])
        .filter((c) => c && (!q || c.name.toLowerCase().includes(q) || c.tag.includes(q) || c.summary.toLowerCase().includes(q)));
      if (!items.length) return '';
      return `<div class="nav-group">
        <div class="nav-group-title"><span>${esc(cat.title)}</span><span class="nav-group-count">${items.length}</span></div>
        <ul class="nav-list">${items.map((c) => {
          const r = `components/${c.id}`;
          return `<li><a class="nav-link" href="#${r}"${activeRoute === r ? ' aria-current="page"' : ''}><span>${esc(c.name)}</span></a></li>`;
        }).join('')}</ul>
      </div>`;
    }).join('');

    const primItems = PRIMITIVES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.classes.toLowerCase().includes(q));
    const primHtml = primItems.length ? `<div class="nav-group">
      <div class="nav-group-title"><span>Static Primitives</span><span class="nav-group-count">${primItems.length}</span></div>
      <ul class="nav-list">${primItems.map((p) => {
        const r = `primitives/${p.id}`;
        return `<li><a class="nav-link" href="#${r}"${activeRoute === r ? ' aria-current="page"' : ''}><span>${esc(p.name)}</span></a></li>`;
      }).join('')}</ul>
    </div>` : '';

    return `${guideLinks ? `<div class="nav-group"><div class="nav-group-title"><span>Getting Started</span></div><ul class="nav-list">${guideLinks}</ul></div>` : ''}${catHtml}${primHtml}`;
  }

  function renderOverview() {
    const dirHtml = CATEGORIES.map((cat) => `
      <section class="doc-section" id="sec-${cat.id}" data-toc="${esc(cat.title)}">
        <h2 class="doc-h2">${esc(cat.title)}</h2>
        <div class="dir-grid">
          ${cat.items.map((id) => {
            const c = COMPONENTS[id];
            return `<a class="dir-card" href="#components/${c.id}">
              <div class="dir-card-top">
                <span class="dir-card-name">${esc(c.name)}</span>
                <span class="dir-card-tag" translate="no">&lt;${c.tag}&gt;</span>
              </div>
              <p class="dir-card-desc">${esc(c.summary)}</p>
            </a>`;
          }).join('')}
        </div>
      </section>
    `).join('');

    return `
      <nav class="kx-breadcrumb" aria-label="Breadcrumb">
        <ol class="kx-breadcrumb-list">
          <li class="kx-breadcrumb-item"><span class="kx-breadcrumb-page" aria-current="page">Documentation</span></li>
        </ol>
      </nav>
      <header class="doc-head">
        <div class="doc-head-top">
          <h1 class="doc-title">Kinetix UI</h1>
          <div class="doc-badges">
            <span class="tag-chip" translate="no">40 Web Components</span>
            <span class="tag-chip" translate="no">17 CSS Primitives</span>
            <span class="tag-chip" translate="no">Zero Dependencies</span>
          </div>
        </div>
        <p class="doc-lede">Precision UI controls with spring physics, subtle hard-offset shadows, and restrained HUD telemetry effects. Drop any single-file Web Component into React, Next.js, Vue, Laravel, Rails, or plain HTML.</p>
        <div class="doc-quick-actions">
          <kinetix-button id="ov-browse">Browse Components</kinetix-button>
          <kinetix-button id="ov-install" variant="secondary">Installation</kinetix-button>
          <a class="pill-btn" href="gallery/">All 40 Live Matrix</a>
          <a class="pill-btn" href="robot/">Robot Telemetry Lab</a>
        </div>
      </header>

      <section class="doc-section" id="sec-workbench" data-toc="Interactive Workbench">
        <h2 class="doc-h2">Interactive Workbench</h2>
        <p class="doc-p">Every control below is live and shares one fixed canvas loop and one <code translate="no">--kx-*</code> token system. Adjust the cluster controls or drag the telemetry mascot.</p>
        <div class="hero-workbench">
          <div class="workbench-grid">
            <div class="workbench-panel">
              <div class="workbench-panel-head">
                <h3 class="workbench-panel-title">Cluster Rollout Console</h3>
                <kinetix-badge id="wb-badge" status="online" pulse>EU-West Ready</kinetix-badge>
              </div>
              <div class="kx-field-group">
                <div class="kx-field">
                  <label class="kx-field-label" for="wb-region">Target Region</label>
                  <kinetix-select id="wb-region" label="Target Region" style="--kx-select-width:100%">
                    <option value="eu-west" selected>EU-West (Frankfurt)</option>
                    <option value="us-east">US-East (Virginia)</option>
                    <option value="ap-south">AP-South (Singapore)</option>
                  </kinetix-select>
                </div>
                <div class="kx-field">
                  <label class="kx-field-label" for="wb-date">Release Window</label>
                  <kinetix-date-picker id="wb-date" value="2026-11-27" clearable label="Release Window" style="--kx-date-picker-width:100%"></kinetix-date-picker>
                </div>
                <div class="kx-field" data-orientation="horizontal">
                  <div class="kx-field-content">
                    <span class="kx-field-label">Auto-failover</span>
                    <p class="kx-field-description">Promote standby replica on heartbeat loss.</p>
                  </div>
                  <kinetix-toggle id="wb-failover" checked label="Auto-failover"></kinetix-toggle>
                </div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:6px">
                <kinetix-button id="wb-deploy">Deploy Release</kinetix-button>
                <kinetix-button id="wb-ping" variant="secondary">Ping Telemetry</kinetix-button>
              </div>
            </div>

            <div class="workbench-panel" style="align-items:center;justify-content:space-between">
              <div class="workbench-panel-head" style="width:100%">
                <h3 class="workbench-panel-title">Live Telemetry &amp; Mascot</h3>
                <span class="tag-chip" translate="no">1:1 Drag</span>
              </div>
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:18px;width:100%">
                <kinetix-robot id="wb-robot" state="idle" shell="cobalt" style="--kx-robot-size:164px"></kinetix-robot>
                <kinetix-gauge id="wb-gauge" value="64" warn="75" crit="90" label="Cluster Load" style="--kx-gauge-size:148px"></kinetix-gauge>
              </div>
              <div style="width:100%;font:500 12px/1.3 var(--kx-mono);color:var(--kx-dim);text-align:center" id="wb-status" aria-live="polite">Ready · Drag robot or click Deploy Release</div>
            </div>
          </div>

          <kinetix-data-table searchable selectable page-size="3" label="Active cluster nodes">
            <table>
              <thead>
                <tr>
                  <th data-key="node" data-sortable>Node</th>
                  <th data-key="region" data-sortable>Region</th>
                  <th data-key="status" data-sortable>Status</th>
                  <th data-key="latency" data-sortable data-type="number" data-align="right">Latency</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>edge-01</td><td>eu-west-1</td><td>Healthy</td><td>11</td></tr>
                <tr><td>edge-02</td><td>us-east-1</td><td>Healthy</td><td>18</td></tr>
                <tr><td>edge-03</td><td>ap-south-1</td><td>Degraded</td><td>124</td></tr>
                <tr><td>edge-04</td><td>eu-central-1</td><td>Healthy</td><td>14</td></tr>
              </tbody>
            </table>
          </kinetix-data-table>
        </div>
      </section>

      ${dirHtml}

      <section class="doc-section" id="sec-architecture" data-toc="Architecture & Credits">
        <h2 class="doc-h2">Architecture &amp; Credits</h2>
        ${renderApiTable(['Layer', 'Implementation'], [
          ['Runtime & Engine', 'Custom Vanilla Web Components (Custom Elements v1, Shadow DOM, ElementInternals) + custom Spring physics & Canvas 2D HUD engine (core.js) + zero-JS CSS (primitives.css). Zero React, Radix UI, or Tailwind dependencies.'],
          ['API & Proportions', 'Component taxonomy, sizing (40px height, 14px text, 8px radius), WAI-ARIA keyboard contracts, and registry.json schema follow shadcn/ui conventions without bundling React or Radix.'],
          ['Origin', 'Core spring/canvas architecture (core.js, tools/) and the initial 11 controls were adapted from finktheartist/sakuga-vfx (MIT), then re-engineered and expanded into Kinetix UI with 29 additional components, primitives.css, robot, theming API, and this documentation browser.'],
        ])}
      </section>
    `;
  }

  function renderComponentPage(comp) {
    const idx = ORDERED_IDS.indexOf(comp.id);
    const prev = idx > 0 ? COMPONENTS[ORDERED_IDS[idx - 1]] : null;
    const next = idx < ORDERED_IDS.length - 1 ? COMPONENTS[ORDERED_IDS[idx + 1]] : null;

    const pgHtml = comp.playground && comp.playground.length ? `<div class="playground-bar" id="pg-bar">
      ${comp.playground.map((ctrl, i) => {
        if (ctrl.type === 'select') {
          return `<label class="pg-ctrl"><span class="pg-lbl">${esc(ctrl.label)}</span><select class="pg-select" data-pg-idx="${i}">${ctrl.options.map((o) => `<option value="${esc(o)}"${o === ctrl.value ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`;
        }
        if (ctrl.type === 'checkbox') {
          return `<label class="pg-check"><input type="checkbox" data-pg-idx="${i}"${ctrl.value ? ' checked' : ''}><span>${esc(ctrl.label)}</span></label>`;
        }
        if (ctrl.type === 'action') {
          return `<kinetix-button size="sm" variant="secondary" data-pg-action="${i}">${esc(ctrl.label)}</kinetix-button>`;
        }
        return '';
      }).join('')}
    </div>` : '';

    const examplesHtml = comp.examples && comp.examples.length ? `
      <section class="doc-section" id="sec-examples" data-toc="Examples">
        <h2 class="doc-h2">Examples</h2>
        <div class="examples-stack">
          ${comp.examples.map((ex, i) => `
            <div>
              <h3 class="doc-h3">${esc(ex.title)}</h3>
              <p class="doc-p">${esc(ex.description)}</p>
              <div class="browser-card" data-ex-card="${i}">
                <div class="browser-bar">
                  <kinetix-tabs class="ex-tabs" label="${esc(ex.title)} view">
                    <option value="preview" selected>Preview</option>
                    <option value="code">Code</option>
                  </kinetix-tabs>
                </div>
                <div class="stage-wrap" data-pane="preview">
                  <div class="stage-inner">${ex.html}</div>
                </div>
                <div data-pane="code" hidden>${renderCodeBlock(ex.html, 'HTML')}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    ` : '';

    const cliCmd = `npx shadcn add kinetix-ui/${comp.id}`;
    const scriptCmd = `<script src="${comp.id}.js"></script>\n<${comp.tag}></${comp.tag}>`;
    const directUrl = new URL(`${comp.id}/${comp.id}.js`, location.href).href;

    return `
      <nav class="kx-breadcrumb" aria-label="Breadcrumb">
        <ol class="kx-breadcrumb-list">
          <li class="kx-breadcrumb-item"><a class="kx-breadcrumb-link" href="#overview">Docs</a></li>
          <li class="kx-breadcrumb-separator" aria-hidden="true">/</li>
          <li class="kx-breadcrumb-item"><span class="kx-breadcrumb-link">${esc(comp.category)}</span></li>
          <li class="kx-breadcrumb-separator" aria-hidden="true">/</li>
          <li class="kx-breadcrumb-item"><span class="kx-breadcrumb-page" aria-current="page">${esc(comp.name)}</span></li>
        </ol>
      </nav>

      <header class="doc-head">
        <div class="doc-head-top">
          <h1 class="doc-title">${esc(comp.name)}</h1>
          <div class="doc-badges">
            <span class="tag-chip" translate="no">&lt;${comp.tag}&gt;</span>
            ${comp.formAssociated ? '<span class="tag-chip">Form-Associated</span>' : ''}
          </div>
        </div>
        <p class="doc-lede">${esc(comp.summary)}</p>
        <div class="doc-quick-actions">
          <a class="pill-btn" href="${comp.id}/">Standalone Demo</a>
          <button class="pill-btn" type="button" id="btn-copy-tag">Copy Script Tag</button>
          <button class="pill-btn" type="button" id="btn-copy-prompt">Copy Agent Prompt</button>
        </div>
      </header>

      <section class="doc-section" id="sec-preview" data-toc="Preview">
        <h2 class="doc-h2">Preview</h2>
        <div class="browser-card" id="main-browser-card">
          <div class="browser-bar">
            <kinetix-tabs id="main-view-tabs" label="Component view">
              <option value="preview" selected>Preview</option>
              <option value="code">Code</option>
            </kinetix-tabs>
            <div class="browser-bar-tools">
              <button class="pill-btn" type="button" id="btn-mobile-frame" aria-pressed="false" style="height:30px;font-size:12px">390px Frame</button>
              <button class="pill-btn" type="button" id="btn-reset-stage" style="height:30px;font-size:12px">Reset</button>
            </div>
          </div>
          <div class="stage-wrap has-telemetry" id="main-stage-wrap" data-pane="preview">
            <div class="stage-inner${['data-table', 'sidebar', 'resizable', 'command', 'navigation-menu', 'carousel', 'terminal', 'accordion'].includes(comp.id) ? ' block' : ''}" id="main-stage-inner">${comp.previewHtml}</div>
          </div>
          ${pgHtml}
          <div class="telemetry-strip" data-pane="preview">
            <div class="telemetry-left">
              <span class="telemetry-dot" aria-hidden="true"></span>
              <span class="telemetry-msg" id="telemetry-msg" aria-live="polite">Ready · Interact with &lt;${comp.tag}&gt; to inspect live events</span>
            </div>
            <span class="telemetry-hint" translate="no">${comp.events.length ? comp.events.map((e) => e[0]).join(' · ') : 'DOM events'}</span>
          </div>
          <div data-pane="code" hidden>${renderCodeBlock(comp.codeHtml, 'HTML + JS')}</div>
        </div>
      </section>

      <section class="doc-section" id="sec-install" data-toc="Installation">
        <h2 class="doc-h2">Installation</h2>
        <p class="doc-p">Install via the shadcn registry CLI or copy <code translate="no">${comp.id}/${comp.id}.js</code> directly into your project. No bundler or runtime dependencies required.</p>
        <div class="browser-card">
          <div class="browser-bar">
            <kinetix-tabs id="install-tabs" label="Install method">
              <option value="cli" selected>shadcn CLI</option>
              <option value="script">Script Tag</option>
              <option value="url">Direct URL</option>
            </kinetix-tabs>
          </div>
          <div data-install-pane="cli">${renderCodeBlock(cliCmd, 'Shell')}</div>
          <div data-install-pane="script" hidden>${renderCodeBlock(scriptCmd, 'HTML')}</div>
          <div data-install-pane="url" hidden>${renderCodeBlock(directUrl, 'URL')}</div>
        </div>
      </section>

      ${examplesHtml}

      <section class="doc-section" id="sec-api" data-toc="API Reference">
        <h2 class="doc-h2">API Reference</h2>
        ${comp.attrs.length ? `<div class="api-block"><h3 class="doc-h3">Attributes &amp; Properties</h3>${renderApiTable(['Attribute', 'Type', 'Default', 'Description'], comp.attrs)}</div>` : ''}
        ${comp.events.length ? `<div class="api-block"><h3 class="doc-h3">Events</h3>${renderApiTable(['Event', 'Payload', 'Description'], comp.events)}</div>` : ''}
        ${comp.methods.length ? `<div class="api-block"><h3 class="doc-h3">Methods</h3>${renderApiTable(['Method', 'Returns', 'Description'], comp.methods)}</div>` : ''}
        ${comp.parts.length ? `<div class="api-block"><h3 class="doc-h3">Shadow DOM Parts (<code translate="no">::part()</code>)</h3>${renderApiTable(['Part', 'Target Element'], comp.parts)}</div>` : ''}
        ${comp.vars.length ? `<div class="api-block"><h3 class="doc-h3">Component CSS Variables</h3>${renderApiTable(['Variable', 'Default', 'Description'], comp.vars)}</div>` : ''}
      </section>

      ${comp.keyboard && comp.keyboard.length ? `
        <section class="doc-section" id="sec-a11y" data-toc="Accessibility">
          <h2 class="doc-h2">Accessibility &amp; Keyboard</h2>
          ${renderApiTable(['Key', 'Behavior'], comp.keyboard)}
        </section>
      ` : ''}

      <nav class="pager" aria-label="Component pagination">
        ${prev ? `<a class="pager-link prev" href="#components/${prev.id}"><span class="pager-dir">← Previous</span><span class="pager-name">${esc(prev.name)}</span></a>` : '<span></span>'}
        ${next ? `<a class="pager-link next" href="#components/${next.id}"><span class="pager-dir">Next →</span><span class="pager-name">${esc(next.name)}</span></a>` : '<span></span>'}
      </nav>
    `;
  }

  function renderInstallationPage() {
    return `
      <nav class="kx-breadcrumb" aria-label="Breadcrumb">
        <ol class="kx-breadcrumb-list">
          <li class="kx-breadcrumb-item"><a class="kx-breadcrumb-link" href="#overview">Docs</a></li>
          <li class="kx-breadcrumb-separator" aria-hidden="true">/</li>
          <li class="kx-breadcrumb-item"><span class="kx-breadcrumb-page" aria-current="page">Installation</span></li>
        </ol>
      </nav>
      <header class="doc-head">
        <h1 class="doc-title">Installation</h1>
        <p class="doc-lede">Every Kinetix UI component is a single self-contained JavaScript file with zero dependencies. Load only the controls you use.</p>
      </header>

      <section class="doc-section" id="sec-cli" data-toc="shadcn CLI">
        <h2 class="doc-h2">1. Install via shadcn CLI</h2>
        <p class="doc-p">Add any component from <code translate="no">registry.json</code> directly into <code translate="no">public/kinetix-ui/</code>:</p>
        ${renderCodeBlock(`npx shadcn add kinetix-ui/button\nnpx shadcn add kinetix-ui/select\nnpx shadcn add kinetix-ui/data-table`, 'Shell', true)}
      </section>

      <section class="doc-section" id="sec-script" data-toc="Script Tag">
        <h2 class="doc-h2">2. Load with a plain script tag</h2>
        <p class="doc-p">Load each component with a standard <code translate="no">&lt;script&gt;</code> tag (not <code translate="no">type="module"</code>). The first script initializes <code translate="no">window.KinetixFX</code> and subsequent scripts reuse the same canvas and animation loop.</p>
        ${renderCodeBlock(`<link rel="stylesheet" href="primitives.css">\n<script src="button/button.js"></script>\n<script src="select/select.js"></script>\n\n<kinetix-button>Confirm</kinetix-button>\n<kinetix-select name="region" label="Region">\n  <option value="eu" selected>EU-West</option>\n</kinetix-select>`, 'HTML', true)}
      </section>

      <section class="doc-section" id="sec-forms" data-toc="Form Integration">
        <h2 class="doc-h2">3. Native FormData Integration</h2>
        <p class="doc-p">All 14 form-associated controls (<code translate="no">toggle</code>, <code translate="no">slider</code>, <code translate="no">checkbox</code>, <code translate="no">radio</code>, <code translate="no">input</code>, <code translate="no">textarea</code>, <code translate="no">input-otp</code>, <code translate="no">rating</code>, <code translate="no">select</code>, <code translate="no">combobox</code>, <code translate="no">toggle-group</code>, <code translate="no">calendar</code>, <code translate="no">date-picker</code>, <code translate="no">dropzone</code>) implement <code translate="no">ElementInternals</code> and submit directly inside native <code translate="no">&lt;form&gt;</code> elements.</p>
      </section>
    `;
  }

  function renderThemingPage() {
    const tokens = [
      ['--kx-page', '#f6f8fc', '#080c14', 'Page canvas background'],
      ['--kx-card', '#ffffff', '#0e1524', 'Elevated card and popover surface'],
      ['--kx-ink', '#0b1224', '#e6f1ff', 'Primary foreground text'],
      ['--kx-dim', '#526384', '#93a8c8', 'Secondary / muted text (WCAG AA)'],
      ['--kx-pri', '#1e40ff', '#00e5ff', 'Primary brand action color'],
      ['--kx-acc', '#0891b2', '#00f0ff', 'Focus ring and HUD telemetry accent'],
      ['--kx-line', '#cbd5e1', '#243452', 'Structural container border'],
      ['--kx-border', '#7c8ba5', '#4b658f', 'Interactive control border (>= 3:1)'],
      ['--kx-danger', '#dc2626', '#f87171', 'Destructive / error semantic color'],
      ['--kx-success', '#15803d', '#34d399', 'Success semantic color'],
      ['--kx-warn', '#b45309', '#fbbf24', 'Warning semantic color'],
      ['--kx-r', '8px', '8px', 'Base border radius'],
      ['--kx-bw', '1px', '1px', 'Base border width'],
      ['--kx-h / --kx-h-sm / --kx-h-lg', '40px / 34px / 46px', '40px / 34px / 46px', 'Control height scale'],
      ['--kx-fx', '1', '1', 'Set 0 to disable canvas HUD effects while keeping springs'],
    ];

    return `
      <nav class="kx-breadcrumb" aria-label="Breadcrumb">
        <ol class="kx-breadcrumb-list">
          <li class="kx-breadcrumb-item"><a class="kx-breadcrumb-link" href="#overview">Docs</a></li>
          <li class="kx-breadcrumb-separator" aria-hidden="true">/</li>
          <li class="kx-breadcrumb-item"><span class="kx-breadcrumb-page" aria-current="page">Theming &amp; Tokens</span></li>
        </ol>
      </nav>
      <header class="doc-head">
        <h1 class="doc-title">Theming &amp; Tokens</h1>
        <p class="doc-lede">Every component and static primitive shares zero-specificity <code translate="no">--kx-*</code> CSS custom properties. Canvas HUD effects automatically sync from CSS overrides via <code translate="no">MutationObserver</code>.</p>
      </header>

      <section class="doc-section" id="sec-presets" data-toc="Runtime Presets">
        <h2 class="doc-h2">Runtime Presets &amp; API</h2>
        <p class="doc-p">Switch presets live or pass any custom token map to <code translate="no">KinetixFX.setTheme()</code>:</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px">
          <kinetix-button size="sm" onclick="KinetixFX.setTheme('titanium')">Titanium Cobalt</kinetix-button>
          <kinetix-button size="sm" variant="secondary" onclick="KinetixFX.setTheme('emerald')">Emerald</kinetix-button>
          <kinetix-button size="sm" variant="secondary" onclick="KinetixFX.setTheme('amber')">Amber</kinetix-button>
          <kinetix-button size="sm" variant="secondary" onclick="KinetixFX.setTheme('violet')">Violet</kinetix-button>
        </div>
        ${renderCodeBlock(`// Apply a built-in preset or custom token map\nKinetixFX.setTheme('emerald');\nKinetixFX.setTheme({ '--kx-pri': '#5b21b6', '--kx-r': '4px', '--kx-bw': '1px' });\n\n// Disable canvas HUD effects while keeping spring physics\nKinetixFX.fx = false;`, 'JavaScript', true)}
      </section>

      <section class="doc-section" id="sec-tokens" data-toc="Token Reference">
        <h2 class="doc-h2">CSS Custom Properties</h2>
        ${renderApiTable(['Token', 'Light Default', 'Dark Default', 'Purpose'], tokens)}
      </section>
    `;
  }

  function renderPrimitivesPage(focusId = null) {
    const list = focusId ? PRIMITIVES.filter((p) => p.id === focusId) : PRIMITIVES;
    const active = focusId && list.length ? list[0] : null;
    return `
      <nav class="kx-breadcrumb" aria-label="Breadcrumb">
        <ol class="kx-breadcrumb-list">
          <li class="kx-breadcrumb-item"><a class="kx-breadcrumb-link" href="#overview">Docs</a></li>
          <li class="kx-breadcrumb-separator" aria-hidden="true">/</li>
          <li class="kx-breadcrumb-item"><a class="kx-breadcrumb-link" href="#primitives">Static Primitives</a></li>
          ${active ? `<li class="kx-breadcrumb-separator" aria-hidden="true">/</li><li class="kx-breadcrumb-item"><span class="kx-breadcrumb-page" aria-current="page">${esc(active.name)}</span></li>` : ''}
        </ol>
      </nav>
      <header class="doc-head">
        <div class="doc-head-top">
          <h1 class="doc-title">${active ? esc(active.name) : 'Static Primitives'}</h1>
          <span class="tag-chip" translate="no">primitives.css</span>
        </div>
        <p class="doc-lede">${active ? esc(active.summary) : 'Zero-JS CSS classes in primitives.css for layout, typography, tables, alerts, avatars, skeletons, and form fields sharing the exact --kx-* tokens.'}</p>
        <div class="doc-quick-actions">
          <a class="pill-btn" href="primitives/">Full Primitives Showcase</a>
          ${active ? '<a class="pill-btn" href="#primitives">View All 17 Primitives</a>' : ''}
        </div>
      </header>

      <section class="doc-section" id="sec-prim-install" data-toc="Stylesheet">
        <h2 class="doc-h2">Load Stylesheet</h2>
        ${renderCodeBlock(`<link rel="stylesheet" href="primitives.css">`, 'HTML', true)}
      </section>

      <section class="doc-section" id="sec-prim-list" data-toc="Primitives">
        <h2 class="doc-h2">${active ? 'Preview &amp; Code' : 'All 17 Static Primitives'}</h2>
        <div class="examples-stack">
          ${list.map((p, i) => `
            <div id="prim-${p.id}">
              <h3 class="doc-h3">${esc(p.name)} <code class="api-code" translate="no">${esc(p.classes)}</code></h3>
              <p class="doc-p">${esc(p.summary)}</p>
              <div class="browser-card" data-ex-card="p-${i}">
                <div class="browser-bar">
                  <kinetix-tabs class="ex-tabs" label="${esc(p.name)} view">
                    <option value="preview" selected>Preview</option>
                    <option value="code">Code</option>
                  </kinetix-tabs>
                </div>
                <div class="stage-wrap" data-pane="preview">
                  <div class="stage-inner">${p.previewHtml}</div>
                </div>
                <div data-pane="code" hidden>${renderCodeBlock(p.codeHtml, 'HTML')}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  function renderAgentsPage() {
    return `
      <nav class="kx-breadcrumb" aria-label="Breadcrumb">
        <ol class="kx-breadcrumb-list">
          <li class="kx-breadcrumb-item"><a class="kx-breadcrumb-link" href="#overview">Docs</a></li>
          <li class="kx-breadcrumb-separator" aria-hidden="true">/</li>
          <li class="kx-breadcrumb-item"><span class="kx-breadcrumb-page" aria-current="page">Agent &amp; LLM Guide</span></li>
        </ol>
      </nav>
      <header class="doc-head">
        <h1 class="doc-title">Agent &amp; LLM Guide</h1>
        <p class="doc-lede">Machine-readable manifests and authoring rules so coding agents wire real Kinetix UI files instead of redrawing controls from scratch.</p>
      </header>
      <section class="doc-section" id="sec-files" data-toc="Manifests">
        <h2 class="doc-h2">Machine-Readable Files</h2>
        <div class="dir-grid">
          <a class="dir-card" href="llms.txt"><div class="dir-card-top"><span class="dir-card-name">llms.txt</span><span class="dir-card-tag">Index</span></div><p class="dir-card-desc">Concise index of all 40 Web Components, primitives.css, and token rules.</p></a>
          <a class="dir-card" href="registry.json"><div class="dir-card-top"><span class="dir-card-name">registry.json</span><span class="dir-card-tag">41 items</span></div><p class="dir-card-desc">shadcn-compatible registry manifest for npx shadcn add.</p></a>
          <a class="dir-card" href="skills/kinetix-ui/SKILL.md"><div class="dir-card-top"><span class="dir-card-name">kinetix-ui Skill</span><span class="dir-card-tag">SKILL.md</span></div><p class="dir-card-desc">Authoring workflow, Spring physics rules, and look.mjs verification.</p></a>
        </div>
      </section>
    `;
  }

  function renderFrameworksPage() {
    return `
      <nav class="kx-breadcrumb" aria-label="Breadcrumb">
        <ol class="kx-breadcrumb-list">
          <li class="kx-breadcrumb-item"><a class="kx-breadcrumb-link" href="#overview">Docs</a></li>
          <li class="kx-breadcrumb-separator" aria-hidden="true">/</li>
          <li class="kx-breadcrumb-item"><span class="kx-breadcrumb-page" aria-current="page">Frameworks &amp; TypeScript</span></li>
        </ol>
      </nav>
      <header class="doc-head">
        <h1 class="doc-title">Frameworks &amp; TypeScript</h1>
        <p class="doc-lede">First-class integration for React 18/19, Next.js App Router, Vue 3, Nuxt, Laravel (Blade + Inertia Vue), Ruby on Rails, and static HTML.</p>
      </header>

      <section class="doc-section" id="sec-react" data-toc="React & Next.js">
        <h2 class="doc-h2">React 18/19 &amp; Next.js App Router</h2>
        <p class="doc-p">Use <code translate="no">react/index.js</code> (<code translate="no">'use client'</code>, <code translate="no">forwardRef</code>, upgrade-safe property sync, and <code translate="no">kinetix:*</code> event bridging) alongside <code translate="no">react/index.d.ts</code> and <code translate="no">types/kinetix.d.ts</code>. All 40 component scripts also guard <code translate="no">typeof window !== 'undefined'</code> for SSR safety.</p>
        ${renderCodeBlock(`'use client';\nimport { useEffect, useRef } from 'react';\nimport {\n  KinetixButton,\n  KinetixDataTable,\n  loadKinetix,\n  type KinetixButtonElement,\n} from '@/kinetix-ui/react';\n\nexport function DeployPanel() {\n  const btnRef = useRef<KinetixButtonElement>(null);\n\n  useEffect(() => {\n    loadKinetix(['button', 'data-table'], '/kinetix-ui');\n  }, []);\n\n  return (\n    <>\n      <KinetixButton ref={btnRef} variant="primary" onClick={() => btnRef.current?.done()}>\n        Deploy\n      </KinetixButton>\n      <KinetixDataTable\n        searchable\n        columns={[{ key: 'node', label: 'Node', sortable: true }]}\n        data={[{ node: 'edge-01' }]}\n        onKinetixSort={(e) => console.log(e.detail.key, e.detail.direction)}\n      />\n    </>\n  );\n}`, 'TSX (Next.js / React)', true)}
      </section>

      <section class="doc-section" id="sec-vue" data-toc="Vue 3 & Nuxt">
        <h2 class="doc-h2">Vue 3, Nuxt &amp; Laravel Inertia Vue</h2>
        <p class="doc-p">Vue 3 binds properties, arrays, and <code translate="no">kinetix:*</code> events natively. Configure <code translate="no">isCustomElement</code> in Vite/Nuxt and import <code translate="no">types/vue.d.ts</code> for Volar autocomplete.</p>
        ${renderCodeBlock(`// vite.config.ts or nuxt.config.ts\nvue: {\n  template: {\n    compilerOptions: {\n      isCustomElement: (tag) => tag.startsWith('kinetix-'),\n    },\n  },\n}\n\n// In a Vue SFC (<script setup lang="ts">)\nimport '/kinetix-ui/select.js';\nimport '/kinetix-ui/data-table.js';\n// <kinetix-data-table :columns="cols" :data="rows" @kinetix:sort="onSort" />`, 'TypeScript / Vue', true)}
      </section>

      <section class="doc-section" id="sec-backend" data-toc="Laravel & Rails">
        <h2 class="doc-h2">Laravel Blade, Ruby on Rails &amp; Static HTML</h2>
        <p class="doc-p">Load <code translate="no">primitives.css</code> and any component script directly in your layout. All 14 form-associated controls submit natively inside standard <code translate="no">&lt;form&gt;</code> POST requests via <code translate="no">ElementInternals</code>.</p>
        ${renderCodeBlock(`<link rel="stylesheet" href="/kinetix-ui/primitives.css">\n<script src="/kinetix-ui/select.js" defer></script>\n<script src="/kinetix-ui/date-picker.js" defer></script>\n\n<form method="POST" action="/deployments">\n  <kinetix-select name="region" label="Region">\n    <option value="eu-west" selected>EU-West</option>\n  </kinetix-select>\n  <kinetix-date-picker name="release" value="2026-11-27"></kinetix-date-picker>\n  <button type="submit">Submit</button>\n</form>`, 'HTML / Blade / ERB', true)}
      </section>
    `;
  }

  function parseRoute() {
    const q = new URLSearchParams(location.search).get('c');
    if (q && COMPONENTS[q]) return `components/${q}`;
    const raw = location.hash.replace(/^#/, '').replace(/^\/+/, '');
    if (!raw) return 'overview';
    if (raw.startsWith('components/')) {
      const id = raw.slice('components/'.length);
      if (COMPONENTS[id]) return `components/${id}`;
    }
    if (raw.startsWith('primitives/')) {
      const id = raw.slice('primitives/'.length);
      if (PRIMITIVES.some((p) => p.id === id)) return `primitives/${id}`;
    }
    if (['overview', 'installation', 'frameworks', 'theming', 'primitives', 'agents'].includes(raw)) return raw;
    return 'overview';
  }

  const mainEl = document.getElementById('main-content');
  const sideNavEl = document.getElementById('sidebar-nav');
  const mobNavEl = document.getElementById('mobile-nav');
  const tocListEl = document.getElementById('toc-list');
  const sideFilterEl = document.getElementById('side-filter-input');
  const mobDrawer = document.getElementById('mobile-drawer');
  const cmdPalette = document.getElementById('cmd-palette');
  let tocObserver = null;

  function wireExampleCards(root) {
    root.querySelectorAll('[data-ex-card]').forEach((card) => {
      const tabs = card.querySelector('.ex-tabs');
      const prev = card.querySelector('[data-pane="preview"]');
      const code = card.querySelector('[data-pane="code"]');
      tabs?.addEventListener('change', (e) => {
        const isCode = e.detail.value === 'code';
        prev.hidden = isCode;
        code.hidden = !isCode;
      });
    });
    root.querySelectorAll('[data-copy-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const codeEl = document.getElementById(btn.dataset.copyId);
        if (codeEl) copyText(codeEl.textContent, btn);
      });
    });
  }

  function wireOverviewWorkbench() {
    const region = document.getElementById('wb-region');
    const badge = document.getElementById('wb-badge');
    const deploy = document.getElementById('wb-deploy');
    const ping = document.getElementById('wb-ping');
    const gauge = document.getElementById('wb-gauge');
    const robot = document.getElementById('wb-robot');
    const status = document.getElementById('wb-status');
    const toast = document.getElementById('doc-toast');
    document.getElementById('ov-browse')?.addEventListener('click', () => { location.hash = '#components/button'; });
    document.getElementById('ov-install')?.addEventListener('click', () => { location.hash = '#installation'; });
    region?.addEventListener('change', () => {
      const map = { 'eu-west': ['EU-West Ready', 64], 'us-east': ['US-East Ready', 48], 'ap-south': ['AP-South Syncing', 82] };
      const [lbl, load] = map[region.value] || ['Ready', 64];
      if (badge) { badge.textContent = lbl; badge.status = load > 75 ? 'warn' : 'online'; }
      if (gauge) gauge.value = load;
      if (status) status.textContent = `Region switched -> ${region.value} (${load}% load)`;
    });
    deploy?.addEventListener('click', () => {
      if (status) status.textContent = `Deploying to ${region?.value || 'eu-west'}…`;
      setTimeout(() => {
        deploy.done();
        toast?.success('Release deployed', { description: `${region?.value || 'eu-west'} cluster healthy` });
        if (status) status.textContent = `Deployed to ${region?.value || 'eu-west'} ✓`;
      }, 520);
    });
    ping?.addEventListener('click', () => {
      gauge?.ping();
      robot?.pulse();
      if (status) status.textContent = 'Telemetry ping dispatched';
    });
    robot?.addEventListener('robot:dragend', (e) => {
      if (status) status.textContent = `Robot flung (${e.detail.vx}, ${e.detail.vy})`;
    });
  }

  function wireComponentPage(comp) {
    const viewTabs = document.getElementById('main-view-tabs');
    const card = document.getElementById('main-browser-card');
    const stageWrap = document.getElementById('main-stage-wrap');
    const stageInner = document.getElementById('main-stage-inner');
    const mobBtn = document.getElementById('btn-mobile-frame');
    const resetBtn = document.getElementById('btn-reset-stage');
    const telMsg = document.getElementById('telemetry-msg');

    viewTabs?.addEventListener('change', (e) => {
      const isCode = e.detail.value === 'code';
      card.querySelectorAll('[data-pane="preview"]').forEach((el) => { el.hidden = isCode; });
      card.querySelectorAll('[data-pane="code"]').forEach((el) => { el.hidden = !isCode; });
    });

    mobBtn?.addEventListener('click', () => {
      const on = stageWrap.classList.toggle('mobile-frame');
      mobBtn.setAttribute('aria-pressed', String(on));
    });

    const bindTarget = () => {
      const target = document.getElementById('pg-target');
      if (!target) return;
      const logEv = (name, detail) => {
        const extra = detail && typeof detail === 'object' ? ' ' + JSON.stringify(detail) : '';
        const val = 'value' in target && target.value !== undefined && typeof target.value !== 'object' ? ` value=${JSON.stringify(target.value)}` : '';
        if (telMsg) telMsg.textContent = `${name}${val}${extra}`;
      };
      ['click', 'input', 'change', 'kinetix:done', 'kinetix:open', 'kinetix:close', 'kinetix:select', 'kinetix:change', 'kinetix:sort', 'kinetix:page', 'kinetix:resize', 'kinetix:toggle', 'kinetix:threshold', 'kinetix:ping', 'kinetix:status', 'kinetix:copy', 'kinetix:complete', 'kinetix:error', 'kinetix:action', 'kinetix:navigate', 'robot:pulse', 'robot:state', 'robot:boot', 'robot:dragend'].forEach((evName) => {
        target.addEventListener(evName, (e) => logEv(evName, e.detail));
      });
    };
    bindTarget();

    document.getElementById('pg-bar')?.addEventListener('change', (e) => {
      const idx = e.target.dataset.pgIdx;
      if (idx === undefined) return;
      const ctrl = comp.playground[+idx];
      const target = document.getElementById('pg-target');
      if (!ctrl || !target) return;
      if (ctrl.type === 'select') target.setAttribute(ctrl.attr, e.target.value);
      else if (ctrl.type === 'checkbox') target.toggleAttribute(ctrl.attr, e.target.checked);
      if (telMsg) telMsg.textContent = `prop ${ctrl.attr} = ${ctrl.type === 'checkbox' ? e.target.checked : e.target.value}`;
    });

    document.querySelectorAll('[data-pg-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ctrl = comp.playground[+btn.dataset.pgAction];
        const target = document.getElementById('pg-target');
        if (ctrl && target) ctrl.run(target);
      });
    });

    resetBtn?.addEventListener('click', () => {
      stageInner.innerHTML = comp.previewHtml;
      document.querySelectorAll('#pg-bar [data-pg-idx]').forEach((inp) => {
        const ctrl = comp.playground[+inp.dataset.pgIdx];
        if (!ctrl) return;
        if (ctrl.type === 'select') inp.value = ctrl.value;
        else if (ctrl.type === 'checkbox') inp.checked = !!ctrl.value;
      });
      bindTarget();
      if (telMsg) telMsg.textContent = `Reset <${comp.tag}> preview`;
    });

    const installTabs = document.getElementById('install-tabs');
    installTabs?.addEventListener('change', (e) => {
      const v = e.detail.value;
      document.querySelectorAll('[data-install-pane]').forEach((p) => { p.hidden = p.dataset.installPane !== v; });
    });

    document.getElementById('btn-copy-tag')?.addEventListener('click', (e) => {
      copyText(`<script src="${comp.id}.js"></script>\n<${comp.tag}></${comp.tag}>`, e.currentTarget);
    });
    document.getElementById('btn-copy-prompt')?.addEventListener('click', (e) => {
      copyText(buildAgentPrompt(comp), e.currentTarget);
    });
  }

  function updateToc() {
    if (tocObserver) tocObserver.disconnect();
    const sections = [...mainEl.querySelectorAll('[data-toc]')];
    tocListEl.innerHTML = sections.map((s, i) => `<li><a class="toc-link${i === 0 ? ' active' : ''}" href="#${s.id}" data-toc-target="${s.id}">${esc(s.dataset.toc)}</a></li>`).join('');
    tocListEl.querySelectorAll('.toc-link').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById(a.dataset.tocTarget)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    if (!sections.length) return;
    tocObserver = new IntersectionObserver((entries) => {
      for (const ent of entries) {
        if (ent.isIntersecting) {
          tocListEl.querySelectorAll('.toc-link').forEach((l) => l.classList.toggle('active', l.dataset.tocTarget === ent.target.id));
        }
      }
    }, { rootMargin: '-80px 0px -65% 0px', threshold: 0 });
    sections.forEach((s) => tocObserver.observe(s));
  }

  function renderRoute() {
    const route = parseRoute();
    const filter = sideFilterEl?.value || '';
    const navHtml = renderSidebarHtml(route, filter);
    sideNavEl.innerHTML = navHtml;
    mobNavEl.innerHTML = navHtml;

    document.querySelectorAll('.topnav a[data-nav]').forEach((a) => {
      const k = a.dataset.nav;
      const active = (k === 'overview' && route === 'overview') ||
        (k === 'components' && route.startsWith('components/')) ||
        (k === 'frameworks' && route === 'frameworks') ||
        (k === 'primitives' && route.startsWith('primitives')) ||
        (k === 'theming' && route === 'theming');
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    if (route === 'overview') {
      document.title = 'Kinetix UI: Precision Motion Web Components';
      mainEl.innerHTML = `<div class="doc-container">${renderOverview()}</div>`;
      wireOverviewWorkbench();
    } else if (route === 'installation') {
      document.title = 'Installation · Kinetix UI';
      mainEl.innerHTML = `<div class="doc-container">${renderInstallationPage()}</div>`;
    } else if (route === 'frameworks') {
      document.title = 'Frameworks & TypeScript · Kinetix UI';
      mainEl.innerHTML = `<div class="doc-container">${renderFrameworksPage()}</div>`;
    } else if (route === 'theming') {
      document.title = 'Theming & Tokens · Kinetix UI';
      mainEl.innerHTML = `<div class="doc-container">${renderThemingPage()}</div>`;
    } else if (route === 'primitives' || route.startsWith('primitives/')) {
      const pid = route.includes('/') ? route.split('/')[1] : null;
      document.title = `${pid ? PRIMITIVES.find((p) => p.id === pid)?.name + ' · ' : ''}Static Primitives · Kinetix UI`;
      mainEl.innerHTML = `<div class="doc-container">${renderPrimitivesPage(pid)}</div>`;
    } else if (route === 'agents') {
      document.title = 'Agent & LLM Guide · Kinetix UI';
      mainEl.innerHTML = `<div class="doc-container">${renderAgentsPage()}</div>`;
    } else if (route.startsWith('components/')) {
      const comp = COMPONENTS[route.split('/')[1]];
      document.title = `${comp.name} · Kinetix UI`;
      mainEl.innerHTML = `<div class="doc-container">${renderComponentPage(comp)}</div>`;
      wireComponentPage(comp);
    }

    wireExampleCards(mainEl);
    updateToc();
    if (mobDrawer?.open) mobDrawer.close();
    window.scrollTo(0, 0);
  }

  // Populate Command Palette
  if (cmdPalette) {
    const guideOpts = [
      ['overview', 'Introduction & Workbench', 'docs home overview'],
      ['installation', 'Installation', 'install cli script'],
      ['frameworks', 'Frameworks & TypeScript', 'react nextjs vue nuxt laravel rails typescript dts'],
      ['theming', 'Theming & Tokens', 'theme dark css variables'],
      ['primitives', 'Static Primitives (17)', 'css card table alert'],
      ['agents', 'Agent & LLM Guide', 'llms registry skill'],
    ];
    cmdPalette.innerHTML = `
      <optgroup label="Guides">
        ${guideOpts.map(([v, t, kw]) => `<option value="${v}" keywords="${kw}">${esc(t)}</option>`).join('')}
      </optgroup>
      ${CATEGORIES.map((cat) => `<optgroup label="${esc(cat.title)}">
        ${cat.items.map((id) => {
          const c = COMPONENTS[id];
          return `<option value="components/${c.id}" shortcut="&lt;${c.tag}&gt;" keywords="${esc(c.category + ' ' + c.summary)}">${esc(c.name)}</option>`;
        }).join('')}
      </optgroup>`).join('')}
      <optgroup label="Static Primitives">
        ${PRIMITIVES.map((p) => `<option value="primitives/${p.id}" shortcut=".kx-${p.id}" keywords="${esc(p.classes)}">${esc(p.name)}</option>`).join('')}
      </optgroup>
    `;
    cmdPalette.addEventListener('kinetix:select', (e) => {
      location.hash = '#' + e.detail.value;
      cmdPalette.close();
    });
  }

  document.getElementById('search-trigger')?.addEventListener('click', () => cmdPalette?.show());
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdPalette?.toggle();
    }
  });

  document.getElementById('mob-menu-btn')?.addEventListener('click', () => mobDrawer?.show());
  sideFilterEl?.addEventListener('input', () => {
    const route = parseRoute();
    const html = renderSidebarHtml(route, sideFilterEl.value);
    sideNavEl.innerHTML = html;
    mobNavEl.innerHTML = html;
  });

  // Theme Toggle & Customizer
  const themeBtn = document.getElementById('theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  themeBtn?.addEventListener('click', () => {
    const dark = document.documentElement.classList.toggle('dark');
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.textContent = dark ? 'Light' : 'Dark';
    if (themeMeta) themeMeta.content = dark ? '#080c14' : '#f6f8fc';
    const robot = document.getElementById('wb-robot');
    if (robot) robot.shell = dark ? 'titanium' : 'cobalt';
  });

  const custPreset = document.getElementById('cust-preset');
  const custRadius = document.getElementById('cust-radius');
  const custBorder = document.getElementById('cust-border');
  const custFx = document.getElementById('cust-fx');
  const custSaid = document.getElementById('cust-said');
  const applyCustom = () => {
    const fx = window.KinetixFX;
    if (!fx) return;
    const base = fx.themes[custPreset.value || 'titanium'] || {};
    fx.setTheme({
      ...base,
      '--kx-r': custRadius.value || '8px',
      '--kx-bw': custBorder.value || '1px',
      '--kx-fx': custFx.checked ? '1' : '0',
    });
  };
  custPreset?.addEventListener('change', applyCustom);
  custRadius?.addEventListener('change', applyCustom);
  custBorder?.addEventListener('change', applyCustom);
  custFx?.addEventListener('change', applyCustom);
  document.getElementById('cust-copy')?.addEventListener('click', (e) => {
    const fx = window.KinetixFX;
    const vars = { ...(fx?.themes[custPreset.value || 'titanium'] || {}), '--kx-r': custRadius.value || '8px', '--kx-bw': custBorder.value || '1px' };
    if (!custFx.checked) vars['--kx-fx'] = '0';
    const css = `:root {\n${Object.entries(vars).filter(([, v]) => v != null).map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}`;
    copyText(css, e.currentTarget);
    if (custSaid) custSaid.textContent = 'CSS tokens copied';
  });
  document.getElementById('cust-reset')?.addEventListener('click', () => {
    if (custPreset) custPreset.value = 'titanium';
    if (custRadius) custRadius.value = '8px';
    if (custBorder) custBorder.value = '1px';
    if (custFx) custFx.checked = true;
    window.KinetixFX?.setTheme('titanium');
    if (custSaid) custSaid.textContent = 'Reset to Titanium Cobalt';
  });

  window.addEventListener('hashchange', renderRoute);
  renderRoute();
})();
