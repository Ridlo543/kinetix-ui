// Kinetix UI Documentation Catalog: 40 Web Components + 17 Static Primitives
window.KINETIX_DOCS = (() => {
  const CATEGORIES = [
    { id: 'actions', title: 'Actions & Inputs', items: ['button', 'toggle', 'toggle-group', 'checkbox', 'radio', 'input', 'textarea', 'input-otp', 'slider', 'rating', 'dropzone'] },
    { id: 'selection', title: 'Selection & Pickers', items: ['select', 'combobox', 'calendar', 'date-picker', 'command'] },
    { id: 'overlays', title: 'Overlays & Menus', items: ['dialog', 'drawer', 'popover', 'tooltip', 'hover-card', 'dropdown-menu', 'context-menu'] },
    { id: 'navigation', title: 'Navigation & Layout', items: ['tabs', 'accordion', 'collapsible', 'pagination', 'menubar', 'navigation-menu', 'resizable', 'sidebar'] },
    { id: 'feedback', title: 'Data & Feedback', items: ['data-table', 'progress', 'spinner', 'toast', 'badge', 'carousel'] },
    { id: 'telemetry', title: 'Telemetry & Motion', items: ['gauge', 'terminal', 'robot'] },
  ];

  const COMPONENTS = {
    button: {
      id: 'button',
      name: 'Button',
      tag: 'kinetix-button',
      category: 'Actions & Inputs',
      summary: 'Tactile spring-press button with five variants, three sizes, perimeter HUD lock, and async done() check confirmation.',
      previewHtml: `<kinetix-button id="pg-target">Confirm Deploy</kinetix-button>`,
      codeHtml: `<script src="button/button.js"></script>

<kinetix-button variant="primary" size="md">Confirm Deploy</kinetix-button>

<script>
  const btn = document.querySelector('kinetix-button');
  btn.addEventListener('click', async () => {
    await saveChanges();
    btn.done(); // lands check + nodeGlint for 1.8s
  });
</script>`,
      playground: [
        { type: 'select', attr: 'variant', label: 'Variant', value: 'primary', options: ['primary', 'secondary', 'outline', 'ghost', 'destructive'] },
        { type: 'select', attr: 'size', label: 'Size', value: 'md', options: ['sm', 'md', 'lg'] },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
        { type: 'action', label: 'Trigger done()', run: (el) => el.done() },
      ],
      examples: [
        {
          title: 'Variants',
          description: 'Five semantic variants sharing spring squash-and-release physics.',
          html: `<kinetix-button variant="primary">Primary</kinetix-button>
<kinetix-button variant="secondary">Secondary</kinetix-button>
<kinetix-button variant="outline">Outline</kinetix-button>
<kinetix-button variant="ghost">Ghost</kinetix-button>
<kinetix-button variant="destructive">Destructive</kinetix-button>`,
        },
        {
          title: 'Sizes & Async Confirmation',
          description: 'Three height tokens (--kx-h-sm, --kx-h, --kx-h-lg) and el.done() completion feedback.',
          html: `<kinetix-button size="sm" variant="secondary">Small (34px)</kinetix-button>
<kinetix-button size="md">Default (40px)</kinetix-button>
<kinetix-button size="lg" variant="outline">Large (46px)</kinetix-button>`,
        },
      ],
      attrs: [
        ['variant', '"primary" | "secondary" | "outline" | "ghost" | "destructive"', '"primary"', 'Visual style and HUD burst intensity.'],
        ['size', '"sm" | "md" | "lg"', '"md"', 'Control height mapped to --kx-h-sm, --kx-h, --kx-h-lg.'],
        ['type', '"button" | "submit" | "reset"', '"button"', 'Native button behavior inside forms.'],
        ['disabled', 'boolean', 'false', 'Disables pointer and keyboard activation.'],
      ],
      events: [
        ['click', 'MouseEvent', 'Standard DOM click event fired on activation.'],
      ],
      methods: [
        ['done(hold = 1.8)', 'void', 'Animates a check mark and nodeGlint for hold seconds (0 keeps it until next click).'],
        ['impact()', 'void', 'Plays the spring release and HUD lock reaction programmatically.'],
      ],
      parts: [
        ['button', 'Inner native <button> element.'],
      ],
      vars: [
        ['--kx-h / --kx-h-sm / --kx-h-lg', '40px / 34px / 46px', 'Button height per size.'],
        ['--kx-btn-line / --kx-btn-sh', 'var(--kx-pri) / var(--kx-sh)', 'Primary border and offset shadow.'],
        ['--kx-alt-line / --kx-alt-sh', 'var(--kx-border) / var(--kx-sh)', 'Secondary/outline border and shadow.'],
      ],
      keyboard: [
        ['Enter / Space', 'Activates the button and triggers spring impact.'],
      ],
    },

    toggle: {
      id: 'toggle',
      name: 'Toggle',
      tag: 'kinetix-toggle',
      category: 'Actions & Inputs',
      formAssociated: true,
      summary: 'Compact 44x24px form-associated switch with spring thumb slide, pulse ring, and HUD lock.',
      previewHtml: `<kinetix-toggle id="pg-target" label="Auto-failover" name="failover"></kinetix-toggle>`,
      codeHtml: `<script src="toggle/toggle.js"></script>

<kinetix-toggle name="failover" label="Auto-failover" checked></kinetix-toggle>

<script>
  const sw = document.querySelector('kinetix-toggle');
  sw.addEventListener('change', () => console.log(sw.checked));
</script>`,
      playground: [
        { type: 'checkbox', attr: 'checked', label: 'Checked', value: false },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['checked', 'boolean', 'false', 'Switch state; reflected to aria-checked and FormData.'],
        ['disabled', 'boolean', 'false', 'Prevents toggling and dims the track.'],
        ['label', 'string', '"Toggle"', 'Accessible aria-label announced by screen readers.'],
        ['name', 'string', '""', 'Form field name submitted when checked.'],
        ['value', 'string', '"on"', 'Form value submitted when checked.'],
      ],
      events: [
        ['change', 'Event', 'Fires when toggled by pointer or keyboard.'],
      ],
      methods: [
        ['flip()', 'void', 'Toggles state with spring animation and HUD lock.'],
      ],
      parts: [
        ['switch', 'Outer <button role="switch"> track.'],
        ['knob', 'Sliding spring thumb element.'],
      ],
      vars: [
        ['--kx-pri / --kx-track', '#1e40ff / #e2e8f0', 'Active and inactive track fill colors.'],
      ],
      keyboard: [
        ['Space / Enter', 'Toggles switch state.'],
      ],
    },

    'toggle-group': {
      id: 'toggle-group',
      name: 'Toggle Group',
      tag: 'kinetix-toggle-group',
      category: 'Actions & Inputs',
      formAssociated: true,
      summary: 'Single or multi-select segmented toggle buttons with roving focus, FormData support, and HUD lock.',
      previewHtml: `<kinetix-toggle-group id="pg-target" type="multiple" name="format" label="Text formatting">
  <option value="bold" selected aria-label="Bold">B</option>
  <option value="italic" aria-label="Italic">I</option>
  <option value="underline" aria-label="Underline">U</option>
</kinetix-toggle-group>`,
      codeHtml: `<script src="toggle-group/toggle-group.js"></script>

<kinetix-toggle-group type="multiple" name="format" label="Formatting">
  <option value="bold" selected>B</option>
  <option value="italic">I</option>
  <option value="underline">U</option>
</kinetix-toggle-group>`,
      playground: [
        { type: 'select', attr: 'type', label: 'Type', value: 'multiple', options: ['multiple', 'single'] },
        { type: 'select', attr: 'variant', label: 'Variant', value: 'default', options: ['default', 'outline'] },
        { type: 'select', attr: 'size', label: 'Size', value: 'md', options: ['sm', 'md'] },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['type', '"single" | "multiple"', '"single"', 'Allows one active item or multiple active items.'],
        ['variant', '"default" | "outline"', '"default"', 'Joined segmented bar or outlined buttons.'],
        ['size', '"sm" | "md"', '"md"', 'Compact 32px or standard 38px height.'],
        ['spacing', 'string', '""', 'Gap between items (e.g. "6px" or "true").'],
        ['required', 'boolean', 'false', 'Prevents deselecting the last active item in single mode.'],
        ['disabled', 'boolean', 'false', 'Disables all items in the group.'],
      ],
      events: [
        ['change', 'Event', 'Fires when selection changes.'],
        ['kinetix:change', 'CustomEvent<{ value }>', 'Fires with string (single) or string[] (multiple).'],
      ],
      methods: [],
      parts: [
        ['group', 'Outer role="group" container.'],
        ['item', 'Individual toggle button.'],
      ],
      vars: [
        ['--kx-tg-gap', '0px', 'Gap between toggle buttons when spaced.'],
      ],
      keyboard: [
        ['ArrowLeft / ArrowRight', 'Moves focus across items.'],
        ['Home / End', 'Jumps to first or last item.'],
        ['Space / Enter', 'Toggles focused item.'],
      ],
    },

    checkbox: {
      id: 'checkbox',
      name: 'Checkbox',
      tag: 'kinetix-checkbox',
      category: 'Actions & Inputs',
      formAssociated: true,
      summary: '20x20px form-associated checkbox with spring pop, pulse ring, and HUD lock.',
      previewHtml: `<kinetix-checkbox id="pg-target" name="terms">Accept telemetry terms</kinetix-checkbox>`,
      codeHtml: `<script src="checkbox/checkbox.js"></script>

<kinetix-checkbox name="terms" checked>Accept telemetry terms</kinetix-checkbox>`,
      playground: [
        { type: 'checkbox', attr: 'checked', label: 'Checked', value: false },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['checked', 'boolean', 'false', 'Checked state; participates in FormData.'],
        ['disabled', 'boolean', 'false', 'Disables interaction.'],
        ['name', 'string', '""', 'Form field name.'],
        ['value', 'string', '"on"', 'Submitted value when checked.'],
      ],
      events: [
        ['change', 'Event', 'Fires when checked state changes.'],
      ],
      methods: [],
      parts: [
        ['label', 'Clickable wrapper label.'],
        ['box', '20x20px checkbox indicator.'],
      ],
      vars: [],
      keyboard: [
        ['Space', 'Toggles checked state.'],
      ],
    },

    radio: {
      id: 'radio',
      name: 'Radio',
      tag: 'kinetix-radio',
      category: 'Actions & Inputs',
      formAssociated: true,
      summary: '20x20px form-associated radio group built from <option> children with spring core dot and arc trace.',
      previewHtml: `<kinetix-radio id="pg-target" name="tier" label="Deployment tier">
  <option value="edge" selected>Edge Worker</option>
  <option value="dedicated">Dedicated Node</option>
  <option value="cluster">Multi-Region Cluster</option>
</kinetix-radio>`,
      codeHtml: `<script src="radio/radio.js"></script>

<kinetix-radio name="tier" label="Deployment tier">
  <option value="edge" selected>Edge Worker</option>
  <option value="dedicated">Dedicated Node</option>
  <option value="cluster">Multi-Region Cluster</option>
</kinetix-radio>`,
      playground: [
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['value', 'string', 'first selected', 'Selected option value.'],
        ['disabled', 'boolean', 'false', 'Disables all radio options.'],
        ['label', 'string', '"Options"', 'Accessible radiogroup label.'],
        ['name', 'string', '""', 'Form field name.'],
      ],
      events: [
        ['change', 'Event', 'Fires when selected option changes.'],
      ],
      methods: [],
      parts: [
        ['group', 'Outer role="radiogroup" container.'],
        ['option', 'Individual radio label row.'],
        ['dot', '20x20px radio circle indicator.'],
      ],
      vars: [],
      keyboard: [
        ['ArrowUp / ArrowDown / ArrowLeft / ArrowRight', 'Moves selection across options.'],
      ],
    },

    input: {
      id: 'input',
      name: 'Input',
      tag: 'kinetix-input',
      category: 'Actions & Inputs',
      formAssociated: true,
      summary: 'Form-associated text field with three height sizes, smart spellcheck defaults, spring focus feedback, and HUD lock.',
      previewHtml: `<kinetix-input id="pg-target" name="email" type="email" label="Operator email" placeholder="ops@kinetix.dev"></kinetix-input>`,
      codeHtml: `<script src="input/input.js"></script>

<kinetix-input
  name="email"
  type="email"
  size="md"
  label="Operator email"
  placeholder="ops@kinetix.dev"
></kinetix-input>`,
      playground: [
        { type: 'select', attr: 'size', label: 'Size', value: 'md', options: ['sm', 'md', 'lg'] },
        { type: 'select', attr: 'type', label: 'Type', value: 'email', options: ['text', 'email', 'search', 'url', 'tel', 'password'] },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['value', 'string', '""', 'Current input value; synced with FormData.'],
        ['placeholder', 'string', '""', 'Hint text shown when empty.'],
        ['type', 'string', '"text"', 'text, email, search, url, tel, or password.'],
        ['size', '"sm" | "md" | "lg"', '"md"', 'Height mapped to --kx-h-sm, --kx-h, --kx-h-lg.'],
        ['spellcheck', '"true" | "false"', 'auto', 'Defaults false for email, url, search, password.'],
        ['label', 'string', '"Text"', 'Accessible aria-label.'],
        ['disabled', 'boolean', 'false', 'Disables editing.'],
      ],
      events: [
        ['input', 'Event', 'Fires on every keystroke.'],
        ['change', 'Event', 'Fires on commit/blur.'],
      ],
      methods: [],
      parts: [
        ['input', 'Inner native <input> element.'],
      ],
      vars: [
        ['--kx-input-width', '230px', 'Host width of the input control.'],
      ],
      keyboard: [
        ['Standard text input keys', 'Native editing, selection, and form submission.'],
      ],
    },

    textarea: {
      id: 'textarea',
      name: 'Textarea',
      tag: 'kinetix-textarea',
      category: 'Actions & Inputs',
      formAssociated: true,
      summary: 'Multi-line form-associated text field with autoresize, live character counter, invalid state, and HUD lock.',
      previewHtml: `<kinetix-textarea id="pg-target" name="notes" label="Release notes" placeholder="Describe deployment changes…" autoresize maxlength="160"></kinetix-textarea>`,
      codeHtml: `<script src="textarea/textarea.js"></script>

<kinetix-textarea
  name="notes"
  label="Release notes"
  placeholder="Describe deployment changes…"
  autoresize
  maxlength="160"
></kinetix-textarea>`,
      playground: [
        { type: 'checkbox', attr: 'autoresize', label: 'Autoresize', value: true },
        { type: 'checkbox', attr: 'invalid', label: 'Invalid', value: false },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['value', 'string', '""', 'Current text value.'],
        ['placeholder', 'string', '""', 'Placeholder text.'],
        ['rows', 'number', '3', 'Initial visible row count.'],
        ['maxlength', 'number', 'none', 'Enables live tabular-nums character counter.'],
        ['autoresize', 'boolean', 'false', 'Expands height automatically as lines grow.'],
        ['invalid', 'boolean', 'false', 'Applies --kx-danger border and aria-invalid.'],
        ['readonly', 'boolean', 'false', 'Prevents editing while keeping focusable.'],
        ['disabled', 'boolean', 'false', 'Disables editing.'],
      ],
      events: [
        ['input', 'Event', 'Fires on text input.'],
        ['change', 'Event', 'Fires on commit/blur.'],
      ],
      methods: [],
      parts: [
        ['textarea', 'Inner native <textarea> element.'],
        ['counter', 'Character count readout when maxlength is set.'],
      ],
      vars: [
        ['--kx-textarea-width', '320px', 'Host width of the textarea.'],
      ],
      keyboard: [
        ['Standard textarea keys', 'Native multi-line editing.'],
      ],
    },

    'input-otp': {
      id: 'input-otp',
      name: 'Input OTP',
      tag: 'kinetix-input-otp',
      category: 'Actions & Inputs',
      formAssociated: true,
      summary: 'Grouped one-time passcode slots with paste support, spring pop per digit, mask mode, and completion glint.',
      previewHtml: `<kinetix-input-otp id="pg-target" name="otp" length="6" groups="3,3" label="Verification code"></kinetix-input-otp>`,
      codeHtml: `<script src="input-otp/input-otp.js"></script>

<kinetix-input-otp name="otp" length="6" groups="3,3" label="Verification code"></kinetix-input-otp>

<script>
  document.querySelector('kinetix-input-otp')
    .addEventListener('kinetix:complete', (e) => console.log(e.detail.value));
</script>`,
      playground: [
        { type: 'checkbox', attr: 'mask', label: 'Mask digits', value: false },
        { type: 'checkbox', attr: 'invalid', label: 'Invalid', value: false },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['length', 'number', '6', 'Total number of OTP slots.'],
        ['groups', 'string', '""', 'Comma-separated group sizes (e.g. "3,3" or "2,2,2").'],
        ['pattern', '"digits" | "alphanumeric"', '"digits"', 'Allowed character filter.'],
        ['mask', 'boolean', 'false', 'Masks entered characters with dots.'],
        ['invalid', 'boolean', 'false', 'Applies error border styling.'],
        ['disabled', 'boolean', 'false', 'Disables input.'],
      ],
      events: [
        ['input', 'Event', 'Fires as characters are entered.'],
        ['change', 'Event', 'Fires on value change.'],
        ['kinetix:complete', 'CustomEvent<{ value }>', 'Fires when all slots are filled.'],
      ],
      methods: [],
      parts: [
        ['container', 'Outer slot wrapper.'],
        ['input', 'Hidden accessible input capturing typing and paste.'],
        ['group', 'Grouped slot cluster.'],
        ['slot', 'Individual character cell.'],
      ],
      vars: [],
      keyboard: [
        ['0-9 / Paste', 'Fills slots sequentially; Backspace deletes backward.'],
      ],
    },

    slider: {
      id: 'slider',
      name: 'Slider',
      tag: 'kinetix-slider',
      category: 'Actions & Inputs',
      formAssociated: true,
      summary: 'Form-associated range slider with spring thumb, tabular-nums readout pill, and arc trace on fast release.',
      previewHtml: `<kinetix-slider id="pg-target" name="volume" value="42" min="0" max="100" unit="%" label="Throughput limit"></kinetix-slider>`,
      codeHtml: `<script src="slider/slider.js"></script>

<kinetix-slider name="volume" value="42" min="0" max="100" unit="%" label="Throughput limit"></kinetix-slider>`,
      playground: [
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['value', 'number', '50', 'Current numeric value.'],
        ['min', 'number', '0', 'Minimum value.'],
        ['max', 'number', '100', 'Maximum value.'],
        ['step', 'number', '1', 'Step increment.'],
        ['unit', 'string', '"%"', 'Suffix displayed in the readout pill.'],
        ['label', 'string', '"Slider"', 'Accessible aria-label.'],
        ['disabled', 'boolean', 'false', 'Disables dragging and keyboard stepping.'],
      ],
      events: [
        ['input', 'Event', 'Fires continuously while dragging.'],
        ['change', 'Event', 'Fires on release or keyboard step.'],
      ],
      methods: [],
      parts: [
        ['slider', 'Track and readout container.'],
        ['thumb', 'Spring-animated thumb handle.'],
      ],
      vars: [
        ['--kx-slider-width', '230px', 'Width of the slider track.'],
      ],
      keyboard: [
        ['ArrowLeft / ArrowRight / ArrowUp / ArrowDown', 'Steps value by step attribute.'],
        ['Home / End', 'Jumps to min or max.'],
      ],
    },

    rating: {
      id: 'rating',
      name: 'Rating',
      tag: 'kinetix-rating',
      category: 'Actions & Inputs',
      formAssociated: true,
      summary: 'Form-associated 5-star rating with spring pop, pulse ring, and HUD lock at five.',
      previewHtml: `<kinetix-rating id="pg-target" name="score" value="4" label="Release confidence"></kinetix-rating>`,
      codeHtml: `<script src="rating/rating.js"></script>

<kinetix-rating name="score" value="4" label="Release confidence"></kinetix-rating>`,
      playground: [
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['value', 'number', '0', 'Selected rating from 0 to 5.'],
        ['disabled', 'boolean', 'false', 'Disables star selection.'],
        ['label', 'string', '"Rating"', 'Accessible group label.'],
      ],
      events: [
        ['change', 'Event', 'Fires when rating changes (clicking active star clears to 0).'],
      ],
      methods: [
        ['set(n, quiet)', 'void', 'Sets rating programmatically.'],
      ],
      parts: [
        ['stars', 'Star button container.'],
        ['star', 'Individual star button.'],
      ],
      vars: [],
      keyboard: [
        ['Tab / Enter / Space', 'Focuses and selects star rating.'],
      ],
    },

    dropzone: {
      id: 'dropzone',
      name: 'Dropzone',
      tag: 'kinetix-dropzone',
      category: 'Actions & Inputs',
      formAssociated: true,
      summary: 'Form-associated drag-and-drop file picker with extension/MIME/size validation, spring lift, and HUD lock.',
      previewHtml: `<kinetix-dropzone id="pg-target" name="assets" accept=".png,.jpg,.svg,.json" multiple max-files="4" max-size="2097152" label="Drop assets or click to browse"></kinetix-dropzone>`,
      codeHtml: `<script src="dropzone/dropzone.js"></script>

<kinetix-dropzone
  name="assets"
  accept=".png,.jpg,.svg,.json"
  multiple
  max-files="4"
  max-size="2097152"
></kinetix-dropzone>`,
      playground: [
        { type: 'checkbox', attr: 'multiple', label: 'Multiple', value: true },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
        { type: 'action', label: 'Add Sample File', run: (el) => el.addFiles([new File(['{"ok":true}'], 'telemetry.json', { type: 'application/json' })]) },
        { type: 'action', label: 'Clear', run: (el) => el.clear() },
      ],
      attrs: [
        ['accept', 'string', '""', 'Comma-separated extensions or MIME types.'],
        ['multiple', 'boolean', 'false', 'Allows selecting multiple files.'],
        ['max-size', 'number', 'Infinity', 'Maximum file size in bytes.'],
        ['max-files', 'number', 'Infinity', 'Maximum file count in multiple mode.'],
        ['disabled', 'boolean', 'false', 'Disables drop and file dialog.'],
        ['label', 'string', '"Drop files here or click to browse"', 'Primary prompt text.'],
        ['hint', 'string', 'derived', 'Helper text below prompt.'],
      ],
      events: [
        ['change', 'Event', 'Fires when accepted files change.'],
        ['kinetix:change', 'CustomEvent<{ files }>', 'Fires with current File[] array.'],
        ['kinetix:error', 'CustomEvent<{ errors }>', 'Fires when rejected files fail validation.'],
      ],
      methods: [
        ['addFiles(fileList)', 'void', 'Validates and adds files programmatically.'],
        ['removeFile(index)', 'void', 'Removes file at index.'],
        ['clear()', 'void', 'Clears all selected files.'],
      ],
      parts: [
        ['root', 'Outer wrapper.'],
        ['zone', 'Interactive drop target button.'],
        ['error', 'Validation error banner.'],
        ['list', 'Selected file list.'],
        ['item', 'Individual file row.'],
      ],
      vars: [
        ['--kx-dropzone-width', '360px', 'Host width of the dropzone.'],
      ],
      keyboard: [
        ['Enter / Space', 'Opens native file picker dialog.'],
      ],
    },

    select: {
      id: 'select',
      name: 'Select',
      tag: 'kinetix-select',
      category: 'Selection & Pickers',
      formAssociated: true,
      summary: 'Form-associated dropdown built from <option> and <optgroup> with spring menu, type-ahead, and HUD lock.',
      previewHtml: `<kinetix-select id="pg-target" name="region" label="Cluster Region" placeholder="Select region…">
  <optgroup label="Primary">
    <option value="us-east">US-East (Virginia)</option>
    <option value="eu-west" selected>EU-West (Frankfurt)</option>
    <option value="ap-south">AP-South (Singapore)</option>
  </optgroup>
  <optgroup label="Maintenance">
    <option value="us-west" disabled>US-West (Offline)</option>
  </optgroup>
</kinetix-select>`,
      codeHtml: `<script src="select/select.js"></script>

<kinetix-select name="region" label="Cluster Region" placeholder="Select region…">
  <optgroup label="Primary">
    <option value="us-east">US-East</option>
    <option value="eu-west" selected>EU-West</option>
    <option value="ap-south">AP-South</option>
  </optgroup>
</kinetix-select>`,
      playground: [
        { type: 'select', attr: 'size', label: 'Size', value: 'md', options: ['sm', 'md', 'lg'] },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['value', 'string', 'first selected', 'Selected option value.'],
        ['size', '"sm" | "md" | "lg"', '"md"', 'Trigger height mapped to --kx-h-sm, --kx-h, --kx-h-lg.'],
        ['placeholder', 'string', '"Select…"', 'Text shown when no option is selected.'],
        ['open', 'boolean', 'false', 'Controls listbox visibility.'],
        ['disabled', 'boolean', 'false', 'Disables trigger button.'],
        ['label', 'string', '"Select"', 'Accessible combobox label.'],
      ],
      events: [
        ['input', 'Event', 'Fires on selection.'],
        ['change', 'Event', 'Fires when selected value changes.'],
      ],
      methods: [
        ['selectValue(v, quiet)', 'void', 'Selects an option by value.'],
      ],
      parts: [
        ['trigger', 'Combobox trigger button.'],
        ['value', 'Selected label span.'],
        ['content', 'Floating listbox menu.'],
        ['item', 'Individual option button.'],
      ],
      vars: [
        ['--kx-select-width', '230px', 'Width of the select trigger.'],
      ],
      keyboard: [
        ['Enter / Space / ArrowDown / ArrowUp', 'Opens menu and moves active option.'],
        ['Home / End / Type-ahead', 'Jumps to first/last or matching option.'],
        ['Escape', 'Closes menu and restores focus to trigger.'],
      ],
    },

    combobox: {
      id: 'combobox',
      name: 'Combobox',
      tag: 'kinetix-combobox',
      category: 'Selection & Pickers',
      formAssociated: true,
      summary: 'Searchable select supporting single or multiple chip selection, <optgroup>, clearable button, and FormData.',
      previewHtml: `<kinetix-combobox id="pg-target" name="framework" label="Framework" placeholder="Search framework…" clearable>
  <optgroup label="Frontend">
    <option value="next" selected>Next.js</option>
    <option value="nuxt">Nuxt</option>
    <option value="astro">Astro</option>
  </optgroup>
  <optgroup label="Backend">
    <option value="rails">Ruby on Rails</option>
    <option value="laravel">Laravel</option>
  </optgroup>
</kinetix-combobox>`,
      codeHtml: `<script src="combobox/combobox.js"></script>

<kinetix-combobox name="framework" label="Framework" clearable>
  <option value="next" selected>Next.js</option>
  <option value="nuxt">Nuxt</option>
  <option value="rails">Ruby on Rails</option>
</kinetix-combobox>`,
      playground: [
        { type: 'checkbox', attr: 'multiple', label: 'Multiple chips', value: false },
        { type: 'checkbox', attr: 'clearable', label: 'Clearable', value: true },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['value', 'string', '""', 'Selected value (comma-joined in multiple mode).'],
        ['multiple', 'boolean', 'false', 'Enables multi-select chip tags.'],
        ['clearable', 'boolean', 'false', 'Shows clear button when value is non-empty.'],
        ['placeholder', 'string', '"Search…"', 'Input placeholder.'],
        ['empty', 'string', '"No results found."', 'Empty filter message.'],
        ['open', 'boolean', 'false', 'Controls dropdown visibility.'],
        ['disabled', 'boolean', 'false', 'Disables input and trigger.'],
      ],
      events: [
        ['change', 'Event', 'Fires when selection changes.'],
        ['kinetix:open', 'CustomEvent', 'Fires when dropdown opens.'],
        ['kinetix:close', 'CustomEvent', 'Fires when dropdown closes.'],
      ],
      methods: [],
      parts: [
        ['control', 'Input and chip wrapper.'],
        ['chips', 'Selected chip container in multiple mode.'],
        ['chip', 'Individual removable chip.'],
        ['input', 'Filter text input.'],
        ['trigger', 'Dropdown toggle button.'],
        ['content', 'Floating option list.'],
        ['item', 'Option row.'],
        ['empty', 'Empty state message.'],
      ],
      vars: [
        ['--kx-combobox-width', '280px', 'Host width of the combobox.'],
      ],
      keyboard: [
        ['ArrowUp / ArrowDown / Home / End', 'Navigates filtered options.'],
        ['Enter', 'Selects active option.'],
        ['Backspace', 'Removes last chip when input is empty in multiple mode.'],
        ['Escape', 'Closes dropdown.'],
      ],
    },

    calendar: {
      id: 'calendar',
      name: 'Calendar',
      tag: 'kinetix-calendar',
      category: 'Selection & Pickers',
      formAssociated: true,
      summary: 'Form-associated single or range date calendar with spring month slide, dropdown caption, and full grid keyboard nav.',
      previewHtml: `<kinetix-calendar id="pg-target" name="date" value="2026-11-27" label="Deployment date"></kinetix-calendar>`,
      codeHtml: `<script src="calendar/calendar.js"></script>

<kinetix-calendar name="date" value="2026-11-27" caption-layout="dropdown"></kinetix-calendar>`,
      playground: [
        { type: 'select', attr: 'mode', label: 'Mode', value: 'single', options: ['single', 'range'] },
        { type: 'select', attr: 'caption-layout', label: 'Caption', value: 'label', options: ['label', 'dropdown'] },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['mode', '"single" | "range"', '"single"', 'Single date or start/end range selection.'],
        ['value', 'string', '""', 'ISO date (YYYY-MM-DD) or start/end in range mode.'],
        ['start / end', 'string', '""', 'Range boundary ISO dates.'],
        ['min / max', 'string', '""', 'Minimum and maximum selectable ISO dates.'],
        ['week-starts-on', 'number', '0', '0 (Sunday) through 6 (Saturday).'],
        ['caption-layout', '"label" | "dropdown"', '"label"', 'Static month label or month/year dropdowns.'],
        ['disabled', 'boolean', 'false', 'Disables date selection.'],
      ],
      events: [
        ['change', 'Event', 'Fires when date or range changes.'],
        ['kinetix:change', 'CustomEvent<{ value, start, end }>', 'Fires with ISO date details.'],
      ],
      methods: [
        ['shiftMonth(delta)', 'void', 'Navigates months with spring slide.'],
      ],
      parts: [
        ['calendar', 'Outer calendar card.'],
        ['header', 'Month navigation header.'],
        ['prev / next', 'Month step buttons.'],
        ['caption', 'Month/year title or dropdowns.'],
      ],
      vars: [],
      keyboard: [
        ['Arrow keys', 'Moves focus across days in the grid.'],
        ['PageUp / PageDown', 'Moves to previous or next month.'],
        ['Home / End', 'Jumps to start or end of week.'],
      ],
    },

    'date-picker': {
      id: 'date-picker',
      name: 'Date Picker',
      tag: 'kinetix-date-picker',
      category: 'Selection & Pickers',
      formAssociated: true,
      summary: 'Form-associated popover date and range picker with Intl.DateTimeFormat display, clear button, and spring calendar.',
      previewHtml: `<kinetix-date-picker id="pg-target" name="release" value="2026-11-27" clearable label="Release date"></kinetix-date-picker>`,
      codeHtml: `<script src="date-picker/date-picker.js"></script>

<kinetix-date-picker
  name="release"
  value="2026-11-27"
  clearable
  caption-layout="dropdown"
></kinetix-date-picker>`,
      playground: [
        { type: 'select', attr: 'mode', label: 'Mode', value: 'single', options: ['single', 'range'] },
        { type: 'checkbox', attr: 'clearable', label: 'Clearable', value: true },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['mode', '"single" | "range"', '"single"', 'Single date or range selection.'],
        ['value', 'string', '""', 'ISO date or start/end range.'],
        ['locale', 'string', 'navigator.language', 'BCP 47 locale passed to Intl.DateTimeFormat.'],
        ['clearable', 'boolean', 'false', 'Shows clear button when a date is selected.'],
        ['caption-layout', '"label" | "dropdown"', '"label"', 'Month/year header style.'],
        ['open', 'boolean', 'false', 'Controls calendar popover visibility.'],
        ['disabled', 'boolean', 'false', 'Disables trigger.'],
      ],
      events: [
        ['change', 'Event', 'Fires when date changes.'],
        ['kinetix:change', 'CustomEvent<{ value, start, end }>', 'Fires with ISO date details.'],
        ['kinetix:open / kinetix:close', 'CustomEvent', 'Fires when popover opens or closes.'],
      ],
      methods: [],
      parts: [
        ['trigger', 'Date picker trigger button.'],
        ['value', 'Formatted date text span.'],
        ['content', 'Floating calendar popover.'],
      ],
      vars: [
        ['--kx-date-picker-width', '260px', 'Width of the trigger button.'],
      ],
      keyboard: [
        ['Enter / Space / ArrowDown', 'Opens calendar popover.'],
        ['Escape', 'Closes popover and returns focus to trigger.'],
      ],
    },

    command: {
      id: 'command',
      name: 'Command',
      tag: 'kinetix-command',
      category: 'Selection & Pickers',
      summary: 'Searchable command palette (inline or modal dialog mode) with instant keyword filtering, shortcuts, and HUD lock.',
      previewHtml: `<kinetix-command id="pg-target" placeholder="Type a command or search…">
  <optgroup label="Operations">
    <option value="deploy" shortcut="⌘D" keywords="release ship">Deploy Release</option>
    <option value="logs" shortcut="⌘L" keywords="telemetry stream">Inspect Logs</option>
  </optgroup>
  <optgroup label="Settings">
    <option value="profile" shortcut="⌘P" keywords="account">Profile</option>
    <option value="billing" shortcut="⌘B" disabled>Billing (Locked)</option>
  </optgroup>
</kinetix-command>`,
      codeHtml: `<script src="command/command.js"></script>

<kinetix-command placeholder="Type a command or search…">
  <optgroup label="Operations">
    <option value="deploy" shortcut="⌘D" keywords="release ship">Deploy Release</option>
    <option value="logs" shortcut="⌘L" keywords="telemetry">Inspect Logs</option>
  </optgroup>
</kinetix-command>`,
      playground: [],
      attrs: [
        ['dialog', 'boolean', 'false', 'Renders as a modal CommandDialog overlay.'],
        ['open', 'boolean', 'false', 'Controls visibility in dialog mode.'],
        ['placeholder', 'string', '"Type a command or search…"', 'Search input placeholder.'],
        ['empty', 'string', '"No results found."', 'Empty state message.'],
        ['title', 'string', '"Command Palette"', 'Accessible dialog/palette label.'],
      ],
      events: [
        ['kinetix:select', 'CustomEvent<{ value, label }>', 'Fires when an item is clicked or activated with Enter.'],
        ['kinetix:open / kinetix:close', 'CustomEvent', 'Fires in dialog mode.'],
      ],
      methods: [
        ['show() / close() / toggle()', 'void', 'Controls modal visibility in dialog mode.'],
      ],
      parts: [
        ['backdrop', 'Modal backdrop in dialog mode.'],
        ['command', 'Palette container.'],
        ['input-wrapper', 'Search bar wrapper.'],
        ['input', 'Search input element.'],
        ['list', 'Scrollable command list.'],
        ['item', 'Command option button.'],
        ['empty', 'Empty filter state.'],
      ],
      vars: [
        ['--kx-command-width', '100%', 'Width in inline mode.'],
      ],
      keyboard: [
        ['ArrowUp / ArrowDown / Home / End', 'Moves active highlight across visible items.'],
        ['Enter', 'Executes active command.'],
        ['Escape', 'Closes dialog mode.'],
      ],
    },

    dialog: {
      id: 'dialog',
      name: 'Dialog',
      tag: 'kinetix-dialog',
      category: 'Overlays & Menus',
      summary: 'Modal and AlertDialog (alert attribute) with spring scale-in, focus trap, Escape handling, and HUD lock.',
      previewHtml: `<div style="display:flex;gap:10px;align-items:center">
  <kinetix-button variant="secondary" onclick="this.nextElementSibling.show()">Open Dialog</kinetix-button>
  <kinetix-dialog id="pg-target" title="Deploy Production Release" description="Confirm rollout to the EU-West cluster.">
    <p style="margin:0">Active connections will drain gracefully before switching traffic.</p>
    <div slot="footer">
      <kinetix-button variant="secondary" data-dialog-close>Cancel</kinetix-button>
      <kinetix-button data-dialog-close>Confirm Deploy</kinetix-button>
    </div>
  </kinetix-dialog>
</div>`,
      codeHtml: `<script src="dialog/dialog.js"></script>

<kinetix-button onclick="dlg.show()">Open Dialog</kinetix-button>
<kinetix-dialog id="dlg" title="Deploy Release" description="Confirm rollout to EU-West.">
  <p>Active connections will drain gracefully.</p>
  <div slot="footer">
    <kinetix-button variant="secondary" data-dialog-close>Cancel</kinetix-button>
    <kinetix-button data-dialog-close>Confirm</kinetix-button>
  </div>
</kinetix-dialog>`,
      playground: [
        { type: 'checkbox', attr: 'alert', label: 'AlertDialog mode', value: false },
        { type: 'action', label: 'Open Dialog', run: (el) => el.show() },
      ],
      attrs: [
        ['open', 'boolean', 'false', 'Controls modal visibility.'],
        ['alert', 'boolean', 'false', 'Enables role="alertdialog", locks backdrop click with shake, focuses [data-dialog-close].'],
        ['title', 'string', '""', 'Dialog heading text.'],
        ['description', 'string', '""', 'Supporting description text.'],
        ['no-close', 'boolean', 'false', 'Hides top-right close button.'],
      ],
      events: [
        ['kinetix:open', 'CustomEvent', 'Fires when dialog opens.'],
        ['kinetix:close', 'CustomEvent<{ reason }>', 'Fires on close ("escape", "backdrop", "close", "api").'],
      ],
      methods: [
        ['show()', 'void', 'Opens dialog and traps focus.'],
        ['close(reason = "api")', 'void', 'Closes dialog and restores prior focus.'],
        ['toggle()', 'void', 'Toggles open state.'],
      ],
      parts: [
        ['backdrop', 'Dimmed overlay backdrop.'],
        ['panel', 'Modal dialog surface.'],
        ['header / title / description', 'Header typography elements.'],
        ['close', 'Top-right close button.'],
        ['body / footer', 'Content and footer slot containers.'],
      ],
      vars: [],
      keyboard: [
        ['Tab / Shift+Tab', 'Cycles focus strictly inside the dialog.'],
        ['Escape', 'Closes dialog (unless blocked).'],
      ],
    },

    drawer: {
      id: 'drawer',
      name: 'Drawer',
      tag: 'kinetix-drawer',
      category: 'Overlays & Menus',
      summary: 'Slide-over drawer (right or bottom) with spring slide, 1:1 header swipe-to-dismiss with velocity handoff, and HUD lock.',
      previewHtml: `<div style="display:flex;gap:10px;align-items:center">
  <kinetix-button variant="secondary" onclick="this.nextElementSibling.show()">Open Drawer</kinetix-button>
  <kinetix-drawer id="pg-target" title="Deployment Inspector" side="right">
    <p style="margin:0">Drag the header bar 1:1 to dismiss with velocity handoff, press Escape, or click outside.</p>
  </kinetix-drawer>
</div>`,
      codeHtml: `<script src="drawer/drawer.js"></script>

<kinetix-button onclick="drw.show()">Open Drawer</kinetix-button>
<kinetix-drawer id="drw" title="Deployment Inspector" side="right">
  <p>Inspector content…</p>
</kinetix-drawer>`,
      playground: [
        { type: 'select', attr: 'side', label: 'Side', value: 'right', options: ['right', 'bottom'] },
        { type: 'action', label: 'Open Drawer', run: (el) => el.show() },
      ],
      attrs: [
        ['open', 'boolean', 'false', 'Controls drawer visibility.'],
        ['side', '"right" | "bottom"', '"right"', 'Edge from which the drawer slides in.'],
        ['title', 'string', '"Inspector"', 'Header title text.'],
      ],
      events: [
        ['kinetix:open', 'CustomEvent', 'Fires when drawer opens.'],
        ['kinetix:close', 'CustomEvent', 'Fires when drawer closes.'],
      ],
      methods: [
        ['show() / close() / toggle()', 'void', 'Programmatic drawer visibility control.'],
      ],
      parts: [
        ['backdrop', 'Overlay backdrop.'],
        ['panel', 'Sliding drawer panel.'],
        ['header', 'Draggable header bar.'],
        ['close', 'Close button.'],
        ['body', 'Scrollable body container.'],
      ],
      vars: [],
      keyboard: [
        ['Escape', 'Closes drawer and restores focus.'],
      ],
    },

    popover: {
      id: 'popover',
      name: 'Popover',
      tag: 'kinetix-popover',
      category: 'Overlays & Menus',
      summary: 'Floating panel with origin-aware spring entrance, custom slot="trigger", [data-popover-close], and HUD lock.',
      previewHtml: `<kinetix-popover id="pg-target" label="Configure Limits" title="Cluster Limits" description="Adjust autoscaling bounds for EU-West.">
  <div style="display:grid;gap:10px">
    <label style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:13px">
      <span>Max Replicas</span>
      <kinetix-input value="12" size="sm" style="--kx-input-width:96px"></kinetix-input>
    </label>
    <kinetix-button size="sm" data-popover-close>Apply</kinetix-button>
  </div>
</kinetix-popover>`,
      codeHtml: `<script src="popover/popover.js"></script>

<kinetix-popover label="Configure" title="Cluster Limits" description="Adjust bounds.">
  <kinetix-button slot="trigger" variant="secondary">Configure</kinetix-button>
  <p>Popover body content…</p>
  <kinetix-button size="sm" data-popover-close>Done</kinetix-button>
</kinetix-popover>`,
      playground: [
        { type: 'select', attr: 'align', label: 'Align', value: 'center', options: ['start', 'center', 'end'] },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['open', 'boolean', 'false', 'Controls popover visibility.'],
        ['align', '"start" | "center" | "end"', '"center"', 'Horizontal alignment relative to trigger.'],
        ['title / description', 'string', '""', 'Optional header title and description.'],
        ['label', 'string', '"Open"', 'Fallback trigger button label.'],
        ['disabled', 'boolean', 'false', 'Disables trigger.'],
      ],
      events: [
        ['kinetix:open / kinetix:close', 'CustomEvent', 'Fires when popover opens or closes.'],
      ],
      methods: [
        ['show() / close() / toggle()', 'void', 'Programmatic visibility control.'],
      ],
      parts: [
        ['trigger', 'Fallback trigger button.'],
        ['content', 'Floating popover panel.'],
        ['header / title / description / body', 'Internal layout sections.'],
      ],
      vars: [
        ['--kx-popover-width', '300px', 'Maximum width of the popover panel.'],
        ['--kx-popover-max-height', '480px', 'Maximum height before scrolling.'],
      ],
      keyboard: [
        ['Escape', 'Closes popover and returns focus to trigger.'],
      ],
    },

    tooltip: {
      id: 'tooltip',
      name: 'Tooltip',
      tag: 'kinetix-tooltip',
      category: 'Overlays & Menus',
      summary: 'Accessible help trigger whose hint springs out on hover, focus, or tap with hard-offset shadow and HUD lock.',
      previewHtml: `<kinetix-tooltip id="pg-target" text="Canvas HUD effects automatically disable under prefers-reduced-motion." label="Motion info"></kinetix-tooltip>`,
      codeHtml: `<script src="tooltip/tooltip.js"></script>

<kinetix-tooltip text="Helpful hint!" label="More info"></kinetix-tooltip>`,
      playground: [],
      attrs: [
        ['text', 'string', '""', 'Tooltip hint text.'],
        ['label', 'string', '"Help"', 'Accessible button label.'],
      ],
      events: [],
      methods: [
        ['show(on = true) / hide()', 'void', 'Shows or hides tooltip programmatically.'],
      ],
      parts: [
        ['button', 'Trigger button.'],
        ['tip', 'Floating tooltip bubble.'],
      ],
      vars: [],
      keyboard: [
        ['Focus / Escape', 'Opens on keyboard focus; Escape dismisses.'],
      ],
    },

    'hover-card': {
      id: 'hover-card',
      name: 'Hover Card',
      tag: 'kinetix-hover-card',
      category: 'Overlays & Menus',
      summary: 'Rich preview card triggered on hover/focus with configurable intent delays, touch tap toggle, and HUD lock.',
      previewHtml: `<kinetix-hover-card id="pg-target" label="@kinetix-ui" open-delay="180" close-delay="160">
  <div style="display:grid;gap:6px">
    <strong>Kinetix UI</strong>
    <span style="color:var(--kx-dim);font-size:13px">Zero-dependency Web Components with spring physics and HUD telemetry.</span>
  </div>
</kinetix-hover-card>`,
      codeHtml: `<script src="hover-card/hover-card.js"></script>

<kinetix-hover-card open-delay="200" close-delay="160">
  <a slot="trigger" href="#overview">@kinetix-ui</a>
  <div>Rich preview content…</div>
</kinetix-hover-card>`,
      playground: [
        { type: 'select', attr: 'align', label: 'Align', value: 'center', options: ['start', 'center', 'end'] },
      ],
      attrs: [
        ['open', 'boolean', 'false', 'Controls preview card visibility.'],
        ['align', '"start" | "center" | "end"', '"center"', 'Horizontal alignment relative to trigger.'],
        ['open-delay', 'number', '200', 'Hover intent delay in ms before opening.'],
        ['close-delay', 'number', '160', 'Delay in ms before closing on pointer leave.'],
        ['label', 'string', '"Preview"', 'Fallback trigger text.'],
        ['disabled', 'boolean', 'false', 'Disables hover card.'],
      ],
      events: [
        ['kinetix:open / kinetix:close', 'CustomEvent', 'Fires when preview opens or closes.'],
      ],
      methods: [
        ['show()', 'void', 'Opens preview card immediately.'],
      ],
      parts: [
        ['trigger', 'Fallback trigger button.'],
        ['content', 'Floating preview card.'],
      ],
      vars: [],
      keyboard: [
        ['Focus / Escape', 'Opens on focus; Escape closes.'],
      ],
    },

    'dropdown-menu': {
      id: 'dropdown-menu',
      name: 'Dropdown Menu',
      tag: 'kinetix-dropdown-menu',
      category: 'Overlays & Menus',
      summary: 'Action menu supporting <optgroup>, <hr>, checkbox/radio items, shortcuts, destructive variant, and HUD lock.',
      previewHtml: `<kinetix-dropdown-menu id="pg-target" label="Node Actions">
  <optgroup label="Operations">
    <option value="inspect" shortcut="⌘I">Inspect Node</option>
    <option value="restart" shortcut="⌘R">Restart Service</option>
  </optgroup>
  <optgroup label="Telemetry">
    <option type="checkbox" value="logs" checked keep-open>Stream Logs</option>
    <option type="radio" name="env" value="prod" checked>Production</option>
    <option type="radio" name="env" value="staging">Staging</option>
  </optgroup>
  <hr>
  <option value="delete" variant="destructive" shortcut="⌘⌫">Delete Node</option>
</kinetix-dropdown-menu>`,
      codeHtml: `<script src="dropdown-menu/dropdown-menu.js"></script>

<kinetix-dropdown-menu label="Node Actions">
  <option value="inspect" shortcut="⌘I">Inspect Node</option>
  <option type="checkbox" value="logs" checked keep-open>Stream Logs</option>
  <hr>
  <option value="delete" variant="destructive">Delete Node</option>
</kinetix-dropdown-menu>`,
      playground: [
        { type: 'select', attr: 'align', label: 'Align', value: 'start', options: ['start', 'center', 'end'] },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['open', 'boolean', 'false', 'Controls menu visibility.'],
        ['align', '"start" | "center" | "end"', '"start"', 'Menu alignment relative to trigger.'],
        ['label', 'string', '"Actions"', 'Fallback trigger button label.'],
        ['disabled', 'boolean', 'false', 'Disables trigger.'],
      ],
      events: [
        ['kinetix:select', 'CustomEvent<{ value, label, type, checked }>', 'Fires when a menu item is activated.'],
        ['kinetix:open / kinetix:close', 'CustomEvent', 'Fires when menu opens or closes.'],
      ],
      methods: [],
      parts: [
        ['trigger', 'Menu trigger button.'],
        ['content', 'Floating menu surface.'],
        ['item', 'Menu item button.'],
      ],
      vars: [],
      keyboard: [
        ['ArrowUp / ArrowDown / Home / End', 'Navigates enabled menu items.'],
        ['Enter / Space', 'Activates focused item.'],
        ['Escape', 'Closes menu and restores focus.'],
      ],
    },

    'context-menu': {
      id: 'context-menu',
      name: 'Context Menu',
      tag: 'kinetix-context-menu',
      category: 'Overlays & Menus',
      summary: 'Right-click action menu anchored at pointer coordinates with checkbox/radio items, Shift+F10 support, and HUD lock.',
      previewHtml: `<kinetix-context-menu id="pg-target" label="Canvas Actions">
  <div slot="trigger" style="display:grid;place-items:center;width:100%;min-height:140px;padding:20px;border:1px dashed var(--kx-border);border-radius:var(--kx-r);color:var(--kx-dim);font-weight:600;cursor:context-menu">Right-click here (or press Shift+F10)</div>
  <optgroup label="Canvas">
    <option value="inspect" shortcut="⌘I">Inspect Node</option>
    <option type="checkbox" value="grid" checked keep-open>Show Grid</option>
  </optgroup>
  <hr>
  <option value="delete" variant="destructive" shortcut="⌘⌫">Delete Node</option>
</kinetix-context-menu>`,
      codeHtml: `<script src="context-menu/context-menu.js"></script>

<kinetix-context-menu label="Canvas Actions">
  <div slot="trigger">Right-click area</div>
  <option value="inspect" shortcut="⌘I">Inspect Node</option>
  <option type="checkbox" value="grid" checked keep-open>Show Grid</option>
  <hr>
  <option value="delete" variant="destructive">Delete Node</option>
</kinetix-context-menu>`,
      playground: [
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['open', 'boolean', 'false', 'Controls context menu visibility.'],
        ['disabled', 'boolean', 'false', 'Disables context menu trigger.'],
        ['label', 'string', '"Context menu"', 'Accessible menu label.'],
      ],
      events: [
        ['kinetix:select', 'CustomEvent<{ value, label, type, checked }>', 'Fires when an item is selected.'],
        ['kinetix:open / kinetix:close', 'CustomEvent', 'Fires when menu opens or closes.'],
      ],
      methods: [],
      parts: [
        ['trigger', 'Context trigger zone.'],
        ['content', 'Floating menu surface.'],
        ['item', 'Menu item button.'],
      ],
      vars: [],
      keyboard: [
        ['Shift+F10', 'Opens context menu from keyboard focus.'],
        ['ArrowUp / ArrowDown / Enter / Escape', 'Navigates, activates, or closes menu.'],
      ],
    },

    tabs: {
      id: 'tabs',
      name: 'Tabs',
      tag: 'kinetix-tabs',
      category: 'Navigation & Layout',
      summary: 'Segmented tab bar with spring sliding indicator, ResizeObserver sync, and HUD lock on land.',
      previewHtml: `<kinetix-tabs id="pg-target" label="Cluster views">
  <option value="overview">Overview</option>
  <option value="metrics">Metrics</option>
  <option value="logs">Logs</option>
  <option value="settings">Settings</option>
</kinetix-tabs>`,
      codeHtml: `<script src="tabs/tabs.js"></script>

<kinetix-tabs label="Cluster views">
  <option value="overview">Overview</option>
  <option value="metrics">Metrics</option>
  <option value="logs">Logs</option>
</kinetix-tabs>

<script>
  document.querySelector('kinetix-tabs')
    .addEventListener('change', (e) => console.log(e.detail));
</script>`,
      playground: [],
      attrs: [
        ['selected', 'number', '0', 'Zero-based active tab index.'],
        ['label', 'string', '"Tabs"', 'Accessible tablist label.'],
      ],
      events: [
        ['change', 'CustomEvent<{ index, value, label }>', 'Fires when active tab changes.'],
      ],
      methods: [
        ['go(index, quiet)', 'void', 'Switches active tab programmatically.'],
      ],
      parts: [
        ['tabs', 'Outer role="tablist" bar.'],
        ['indicator', 'Spring-animated active pill.'],
        ['tab', 'Individual tab button.'],
      ],
      vars: [],
      keyboard: [
        ['ArrowLeft / ArrowRight / Home / End', 'Moves selection across tabs.'],
      ],
    },
    accordion: {
      id: 'accordion',
      name: 'Accordion',
      tag: 'kinetix-accordion',
      category: 'Navigation & Layout',
      summary: 'Collapsible sections built from native <details>/<summary> with interruptible spring height and HUD lock.',
      previewHtml: `<kinetix-accordion id="pg-target" type="single">
  <details open>
    <summary>Zero-dependency architecture</summary>
    <p>Each component ships as one self-contained script with shared window.KinetixFX coordination.</p>
  </details>
  <details>
    <summary>Interruptible spring height</summary>
    <p>Panels animate smoothly between measured heights and settle cleanly to height: auto.</p>
  </details>
  <details>
    <summary>WAI-ARIA keyboard navigation</summary>
    <p>Supports ArrowUp, ArrowDown, Home, and End across section headers.</p>
  </details>
</kinetix-accordion>`,
      codeHtml: `<script src="accordion/accordion.js"></script>

<kinetix-accordion type="single">
  <details open>
    <summary>Section One</summary>
    <p>Content…</p>
  </details>
  <details>
    <summary>Section Two</summary>
    <p>Content…</p>
  </details>
</kinetix-accordion>`,
      playground: [
        { type: 'select', attr: 'type', label: 'Type', value: 'single', options: ['single', 'multiple'] },
        { type: 'select', attr: 'collapsible', label: 'Collapsible', value: 'true', options: ['true', 'false'] },
      ],
      attrs: [
        ['type', '"single" | "multiple"', '"single"', 'Allows one open section or multiple simultaneously.'],
        ['collapsible', '"true" | "false"', '"true"', 'Whether the active section can collapse in single mode.'],
      ],
      events: [
        ['kinetix:change', 'CustomEvent<{ index, open, value }>', 'Fires when a section opens or closes.'],
      ],
      methods: [
        ['open(idx) / close(idx) / toggle(idx)', 'void', 'Controls section state by index.'],
      ],
      parts: [
        ['accordion', 'Outer container.'],
        ['item', 'Section wrapper.'],
        ['trigger', 'Header toggle button.'],
        ['panel', 'Animated content region.'],
      ],
      vars: [
        ['--kx-accordion-width', '420px', 'Host width of the accordion.'],
      ],
      keyboard: [
        ['ArrowUp / ArrowDown / Home / End', 'Moves focus between section triggers.'],
        ['Enter / Space', 'Toggles focused section.'],
      ],
    },

    collapsible: {
      id: 'collapsible',
      name: 'Collapsible',
      tag: 'kinetix-collapsible',
      category: 'Navigation & Layout',
      summary: 'Single disclosure container with interruptible spring height, custom slot="trigger", and HUD lock.',
      previewHtml: `<kinetix-collapsible id="pg-target" label="3 active worker nodes">
  <div style="display:grid;gap:6px;font:600 12.5px/1.35 var(--kx-mono)">
    <div>eu-west-01 // healthy</div>
    <div>us-east-02 // healthy</div>
    <div>ap-south-01 // syncing</div>
  </div>
</kinetix-collapsible>`,
      codeHtml: `<script src="collapsible/collapsible.js"></script>

<kinetix-collapsible label="3 active worker nodes" open>
  <div>eu-west-01 // healthy</div>
</kinetix-collapsible>`,
      playground: [
        { type: 'checkbox', attr: 'open', label: 'Open', value: false },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['open', 'boolean', 'false', 'Controls expanded state.'],
        ['label', 'string', '"Details"', 'Header label text.'],
        ['disabled', 'boolean', 'false', 'Disables toggle trigger.'],
      ],
      events: [
        ['kinetix:change', 'CustomEvent<{ open }>', 'Fires when expanded state changes.'],
      ],
      methods: [
        ['show() / close() / toggle()', 'void', 'Programmatic disclosure control.'],
      ],
      parts: [
        ['root', 'Outer card container.'],
        ['header / label / trigger', 'Header bar and toggle button.'],
        ['content', 'Animated disclosure panel.'],
      ],
      vars: [
        ['--kx-collapsible-width', '340px', 'Host width of the collapsible.'],
      ],
      keyboard: [
        ['Enter / Space', 'Toggles disclosure panel.'],
      ],
    },

    pagination: {
      id: 'pagination',
      name: 'Pagination',
      tag: 'kinetix-pagination',
      category: 'Navigation & Layout',
      summary: 'Accessible page navigation with sliding spring indicator, smart ellipsis, compact mode, and HUD lock.',
      previewHtml: `<kinetix-pagination id="pg-target" total="10" page="3" label="Results pagination"></kinetix-pagination>`,
      codeHtml: `<script src="pagination/pagination.js"></script>

<kinetix-pagination total="10" page="3" siblings="1"></kinetix-pagination>`,
      playground: [
        { type: 'checkbox', attr: 'compact', label: 'Compact', value: false },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['total', 'number', '1', 'Total number of pages.'],
        ['page', 'number', '1', 'Current 1-based page number.'],
        ['siblings', 'number', '1', 'Sibling page buttons shown around active page.'],
        ['compact', 'boolean', 'false', 'Shows compact Page X of Y layout.'],
        ['disabled', 'boolean', 'false', 'Disables page buttons.'],
      ],
      events: [
        ['change', 'Event', 'Fires when page changes.'],
        ['kinetix:change', 'CustomEvent<{ page, total }>', 'Fires with new page number.'],
      ],
      methods: [
        ['go(nextPage, focusPage)', 'void', 'Navigates to a specific page.'],
      ],
      parts: [
        ['nav', 'Outer <nav> container.'],
        ['prev / next', 'Previous and Next buttons.'],
        ['page', 'Page number button.'],
      ],
      vars: [],
      keyboard: [
        ['ArrowLeft / ArrowRight / Home / End', 'Navigates pages from keyboard focus.'],
      ],
    },

    menubar: {
      id: 'menubar',
      name: 'Menubar',
      tag: 'kinetix-menubar',
      category: 'Navigation & Layout',
      summary: 'Horizontal desktop menu bar built from <menu> groups with hover-switch, checkbox/radio items, and HUD lock.',
      previewHtml: `<kinetix-menubar id="pg-target" label="Workspace menu">
  <menu label="File">
    <option value="new" shortcut="⌘N">New Tab</option>
    <option value="open" shortcut="⌘O">Open Workspace</option>
  </menu>
  <menu label="View">
    <option type="checkbox" value="grid" checked keep-open>Show Grid</option>
    <option type="radio" name="zoom" value="100" checked>100%</option>
    <option type="radio" name="zoom" value="125">125%</option>
  </menu>
  <menu label="Node">
    <option value="restart" shortcut="⌘R">Restart</option>
    <hr>
    <option value="delete" variant="destructive">Delete</option>
  </menu>
</kinetix-menubar>`,
      codeHtml: `<script src="menubar/menubar.js"></script>

<kinetix-menubar label="Workspace menu">
  <menu label="File">
    <option value="new" shortcut="⌘N">New Tab</option>
  </menu>
  <menu label="View">
    <option type="checkbox" value="grid" checked keep-open>Show Grid</option>
  </menu>
</kinetix-menubar>`,
      playground: [
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['disabled', 'boolean', 'false', 'Disables all top-level menu triggers.'],
        ['label', 'string', '"Menubar"', 'Accessible menubar label.'],
      ],
      events: [
        ['kinetix:select', 'CustomEvent<{ value, label, menu, type, checked }>', 'Fires when a menu item is activated.'],
      ],
      methods: [],
      parts: [
        ['bar', 'Top-level role="menubar" strip.'],
        ['content', 'Floating dropdown menu panel.'],
      ],
      vars: [],
      keyboard: [
        ['ArrowLeft / ArrowRight', 'Switches between top-level menus.'],
        ['ArrowUp / ArrowDown / Enter / Escape', 'Navigates and activates menu items.'],
      ],
    },

    'navigation-menu': {
      id: 'navigation-menu',
      name: 'Navigation Menu',
      tag: 'kinetix-navigation-menu',
      category: 'Navigation & Layout',
      summary: 'Site navigation bar with shared morphing spring viewport, hover intent delays, and HUD lock.',
      previewHtml: `<kinetix-navigation-menu id="pg-target" label="Primary navigation">
  <div data-nav="Components" data-cols="2">
    <a href="#components/button" data-desc="Tactile spring press with HUD lock.">Button</a>
    <a href="#components/dialog" data-desc="Modal dialog with focus trap.">Dialog</a>
    <a href="#components/select" data-desc="Form-associated dropdown.">Select</a>
    <a href="#components/carousel" data-desc="1:1 drag carousel.">Carousel</a>
  </div>
  <div data-nav="Guides">
    <a href="#installation" data-desc="Single-file script setup.">Installation</a>
    <a href="#theming" data-desc="Override --kx-* variables.">Theming</a>
  </div>
  <a href="#primitives">Primitives</a>
</kinetix-navigation-menu>`,
      codeHtml: `<script src="navigation-menu/navigation-menu.js"></script>

<kinetix-navigation-menu label="Primary navigation">
  <div data-nav="Components" data-cols="2">
    <a href="#components/button" data-desc="Tactile spring press.">Button</a>
    <a href="#components/dialog" data-desc="Modal dialog.">Dialog</a>
  </div>
  <a href="#primitives">Primitives</a>
</kinetix-navigation-menu>`,
      playground: [],
      attrs: [
        ['label', 'string', '"Navigation"', 'Accessible <nav> label.'],
        ['open-delay', 'number', '120', 'Hover intent delay in ms.'],
        ['close-delay', 'number', '180', 'Close delay in ms.'],
      ],
      events: [
        ['kinetix:navigate', 'CustomEvent<{ href, label }>', 'Fires when a navigation link is clicked.'],
        ['kinetix:open / kinetix:close', 'CustomEvent', 'Fires when shared viewport opens or closes.'],
      ],
      methods: [
        ['openMenu(idx)', 'void', 'Opens viewport for trigger index.'],
      ],
      parts: [
        ['nav', 'Outer <nav> element.'],
        ['list', 'Top-level trigger list.'],
        ['viewport', 'Shared morphing spring dropdown viewport.'],
      ],
      vars: [],
      keyboard: [
        ['ArrowLeft / ArrowRight / ArrowDown / Escape', 'Navigates triggers and closes viewport.'],
      ],
    },

    resizable: {
      id: 'resizable',
      name: 'Resizable',
      tag: 'kinetix-resizable',
      category: 'Navigation & Layout',
      summary: 'Split panel group with 1:1 drag handles, keyboard resize, double-click spring reset, and HUD lock.',
      previewHtml: `<kinetix-resizable id="pg-target" label="Workspace split">
  <div style="padding:16px" data-panel data-size="38" data-min="20" data-max="75">
    <strong>Sidebar</strong>
    <div style="color:var(--kx-dim);font-size:12.5px;margin-top:4px">Cluster nodes</div>
  </div>
  <div style="padding:16px" data-panel data-size="62" data-min="25" data-max="80">
    <strong>Inspector</strong>
    <div style="color:var(--kx-dim);font-size:12.5px;margin-top:4px">Drag handle or double-click to reset.</div>
  </div>
</kinetix-resizable>`,
      codeHtml: `<script src="resizable/resizable.js"></script>

<kinetix-resizable orientation="horizontal">
  <div data-panel data-size="38" data-min="20" data-max="75">Left</div>
  <div data-panel data-size="62" data-min="25" data-max="80">Right</div>
</kinetix-resizable>`,
      playground: [
        { type: 'select', attr: 'orientation', label: 'Orientation', value: 'horizontal', options: ['horizontal', 'vertical'] },
        { type: 'checkbox', attr: 'disabled', label: 'Disabled', value: false },
      ],
      attrs: [
        ['orientation', '"horizontal" | "vertical"', '"horizontal"', 'Split axis direction.'],
        ['handle', 'boolean', 'true', 'Shows grip indicator on separator handle.'],
        ['disabled', 'boolean', 'false', 'Locks panel sizes.'],
      ],
      events: [
        ['kinetix:resize', 'CustomEvent<{ sizes }>', 'Fires with percentage array on resize commit.'],
      ],
      methods: [
        ['resetSizes()', 'void', 'Springs panels back to initial data-size percentages.'],
      ],
      parts: [
        ['group', 'Outer flex container.'],
        ['panel', 'Individual resizable panel.'],
        ['handle', 'Draggable role="separator" handle.'],
      ],
      vars: [
        ['--kx-resizable-height', '220px', 'Height of the split container.'],
      ],
      keyboard: [
        ['ArrowLeft / ArrowRight / ArrowUp / ArrowDown', 'Resizes adjacent panels by 2%.'],
        ['Home / End', 'Moves handle to min or max bound.'],
      ],
    },

    sidebar: {
      id: 'sidebar',
      name: 'Sidebar',
      tag: 'kinetix-sidebar',
      category: 'Navigation & Layout',
      summary: 'Collapsible app navigation shell with spring icon rail, mobile drawer fallback, and HUD lock.',
      previewHtml: `<kinetix-sidebar id="pg-target" label="Workspace navigation" collapsible="icon" open style="--kx-sidebar-height:250px">
  <div slot="header">Kinetix Cloud</div>
  <menu label="Platform">
    <option value="overview" icon="grid" selected>Overview</option>
    <option value="nodes" icon="server" badge="12">Nodes</option>
    <option value="logs" icon="terminal">Logs</option>
  </menu>
  <div style="color:var(--kx-dim);font-size:13px">Toggle the rail button or resize below mobile-breakpoint to test drawer mode.</div>
</kinetix-sidebar>`,
      codeHtml: `<script src="sidebar/sidebar.js"></script>

<kinetix-sidebar collapsible="icon" open>
  <div slot="header">Kinetix Cloud</div>
  <menu label="Platform">
    <option value="overview" icon="grid" selected>Overview</option>
    <option value="nodes" icon="server" badge="12">Nodes</option>
  </menu>
  <main>Workspace content…</main>
</kinetix-sidebar>`,
      playground: [
        { type: 'select', attr: 'collapsible', label: 'Collapsible', value: 'icon', options: ['icon', 'offcanvas', 'none'] },
        { type: 'select', attr: 'variant', label: 'Variant', value: 'sidebar', options: ['sidebar', 'floating', 'inset'] },
        { type: 'checkbox', attr: 'open', label: 'Open', value: true },
      ],
      attrs: [
        ['open', 'boolean', 'true', 'Expanded or collapsed state.'],
        ['collapsible', '"icon" | "offcanvas" | "none"', '"icon"', 'Collapse behavior on desktop.'],
        ['side', '"left" | "right"', '"left"', 'Sidebar placement side.'],
        ['variant', '"sidebar" | "floating" | "inset"', '"sidebar"', 'Visual shell style.'],
        ['value', 'string', 'first selected', 'Active navigation item value.'],
        ['mobile-breakpoint', 'number', '768', 'Viewport width below which mobile drawer activates.'],
      ],
      events: [
        ['change', 'Event', 'Fires when active nav item changes.'],
        ['kinetix:select', 'CustomEvent<{ value, label }>', 'Fires on nav item selection.'],
        ['kinetix:toggle', 'CustomEvent<{ open }>', 'Fires when sidebar expands or collapses.'],
      ],
      methods: [
        ['show() / close() / toggle()', 'void', 'Controls sidebar open state.'],
      ],
      parts: [
        ['shell / sidebar / inset / topbar', 'Layout shell regions.'],
        ['header / content / footer / rail', 'Sidebar internal regions.'],
        ['trigger / item / crumb / backdrop', 'Interactive controls.'],
      ],
      vars: [
        ['--kx-sidebar-height', '420px', 'Height of the embedded sidebar shell.'],
      ],
      keyboard: [
        ['ArrowUp / ArrowDown / Home / End', 'Navigates sidebar items.'],
        ['Escape', 'Closes mobile drawer.'],
      ],
    },

    'data-table': {
      id: 'data-table',
      name: 'Data Table',
      tag: 'kinetix-data-table',
      category: 'Data & Feedback',
      summary: 'Sortable, searchable, selectable, and paginated data table built from semantic HTML <table> or JS arrays.',
      previewHtml: `<kinetix-data-table id="pg-target" searchable selectable page-size="3" label="Cluster nodes">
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
      <tr><td>edge-05</td><td>us-west-2</td><td>Syncing</td><td>42</td></tr>
    </tbody>
  </table>
</kinetix-data-table>`,
      codeHtml: `<script src="data-table/data-table.js"></script>

<kinetix-data-table searchable selectable page-size="3" label="Cluster nodes">
  <table>
    <thead>
      <tr>
        <th data-key="node" data-sortable>Node</th>
        <th data-key="latency" data-sortable data-type="number" data-align="right">Latency</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>edge-01</td><td>11</td></tr>
      <tr><td>edge-02</td><td>18</td></tr>
    </tbody>
  </table>
</kinetix-data-table>`,
      playground: [
        { type: 'checkbox', attr: 'searchable', label: 'Searchable', value: true },
        { type: 'checkbox', attr: 'selectable', label: 'Selectable', value: true },
      ],
      attrs: [
        ['searchable', 'boolean', 'false', 'Shows live filter input in toolbar.'],
        ['selectable', 'boolean', 'false', 'Adds row selection checkboxes and select-all header.'],
        ['page-size', 'number', '0', 'Rows per page (0 disables pagination).'],
        ['placeholder', 'string', '"Filter rows…"', 'Search input placeholder.'],
        ['empty', 'string', '"No matching rows."', 'Empty state message.'],
        ['label', 'string', '"Data table"', 'Accessible table label.'],
      ],
      events: [
        ['kinetix:sort', 'CustomEvent<{ key, direction }>', 'Fires when column sort changes.'],
        ['kinetix:select', 'CustomEvent<{ selected }>', 'Fires with selected row objects.'],
        ['kinetix:page', 'CustomEvent<{ page }>', 'Fires when page changes.'],
      ],
      methods: [],
      parts: [
        ['shell / toolbar / search / count', 'Header toolbar and filter controls.'],
        ['wrapper / table / footer', 'Scrollable table wrapper and pagination footer.'],
      ],
      vars: [],
      keyboard: [
        ['Tab / Enter / Space', 'Activates sortable column headers, checkboxes, and pagination.'],
      ],
    },

    progress: {
      id: 'progress',
      name: 'Progress',
      tag: 'kinetix-progress',
      category: 'Data & Feedback',
      summary: '14px telemetry progress bar with tick ruler, scan head, spring easing, and HUD lock completion.',
      previewHtml: `<kinetix-progress id="pg-target" demo label="Syncing cluster state"></kinetix-progress>`,
      codeHtml: `<script src="progress/progress.js"></script>

<kinetix-progress label="Uploading bundle"></kinetix-progress>

<script>
  const bar = document.querySelector('kinetix-progress');
  bar.set(0.65); // eases smoothly toward 65%
  bar.addEventListener('kinetix:done', () => console.log('Complete'));
</script>`,
      playground: [
        { type: 'action', label: 'Set 45%', run: (el) => { el.removeAttribute('demo'); el.set(0.45); } },
        { type: 'action', label: 'Complete (100%)', run: (el) => { el.removeAttribute('demo'); el.set(1); } },
        { type: 'action', label: 'Reset', run: (el) => { el.removeAttribute('demo'); el.reset(); } },
        { type: 'action', label: 'Demo Loop', run: (el) => { el.reset(); el.setAttribute('demo', ''); } },
      ],
      attrs: [
        ['value', 'number', '0', 'Progress fraction from 0 to 1.'],
        ['demo', 'boolean', 'false', 'Plays a looping simulated load for previews.'],
        ['label', 'string', '"Progress"', 'Accessible progressbar label.'],
        ['done-label', 'string', '"Complete ✓"', 'Text shown upon reaching 100%.'],
      ],
      events: [
        ['kinetix:done', 'CustomEvent', 'Fires once when the bar reaches 100%.'],
      ],
      methods: [
        ['set(n, instant)', 'void', 'Updates target progress (0..1).'],
        ['reset()', 'void', 'Resets progress back to 0.'],
      ],
      parts: [
        ['progress', 'Outer progressbar container.'],
        ['bar', 'Track and fill bar.'],
        ['label', 'Percentage / completion readout.'],
      ],
      vars: [
        ['--kx-progress-width', '280px', 'Width of the progress bar.'],
      ],
      keyboard: [],
    },

    spinner: {
      id: 'spinner',
      name: 'Spinner',
      tag: 'kinetix-spinner',
      category: 'Data & Feedback',
      summary: 'Clock-synced telemetry loading indicator (ring, orbit, bars) with completion morph to check.',
      previewHtml: `<kinetix-spinner id="pg-target" size="lg" variant="ring" label="Syncing telemetry"></kinetix-spinner>`,
      codeHtml: `<script src="spinner/spinner.js"></script>

<kinetix-spinner size="md" variant="ring" label="Loading"></kinetix-spinner>

<script>
  document.querySelector('kinetix-spinner').complete();
</script>`,
      playground: [
        { type: 'select', attr: 'variant', label: 'Variant', value: 'ring', options: ['ring', 'orbit', 'bars'] },
        { type: 'select', attr: 'size', label: 'Size', value: 'lg', options: ['sm', 'md', 'lg'] },
        { type: 'checkbox', attr: 'paused', label: 'Paused', value: false },
        { type: 'action', label: 'Complete()', run: (el) => el.complete() },
        { type: 'action', label: 'Reset()', run: (el) => el.reset() },
      ],
      examples: [
        {
          title: 'Variants & Sizes',
          description: 'Ring, orbit, and bars variants synced to the shared KinetixFX clock.',
          html: `<kinetix-spinner size="sm" variant="ring" label="Ring small"></kinetix-spinner>
<kinetix-spinner size="md" variant="orbit" label="Orbit medium"></kinetix-spinner>
<kinetix-spinner size="lg" variant="bars" label="Bars large"></kinetix-spinner>`,
        },
      ],
      attrs: [
        ['variant', '"ring" | "orbit" | "bars"', '"ring"', 'Visual spinner geometry.'],
        ['size', '"sm" | "md" | "lg"', '"md"', '16px, 24px, or 36px diameter.'],
        ['paused', 'boolean', 'false', 'Pauses rotation.'],
        ['done', 'boolean', 'false', 'Shows completed check state.'],
        ['label', 'string', '"Loading"', 'Accessible status label.'],
      ],
      events: [
        ['kinetix:done', 'CustomEvent', 'Fires when complete() finishes morphing.'],
      ],
      methods: [
        ['complete()', 'void', 'Morphs spinner into a check mark with nodeGlint.'],
        ['reset()', 'void', 'Returns to active spinning state.'],
      ],
      parts: [
        ['spinner', 'Outer role="status" SVG wrapper.'],
      ],
      vars: [
        ['--kx-spin-size', '24px', 'Custom pixel size override.'],
      ],
      keyboard: [],
    },

    toast: {
      id: 'toast',
      name: 'Toast',
      tag: 'kinetix-toast',
      category: 'Data & Feedback',
      summary: 'Sonner-style multi-toast stack with semantic variants, swipe-to-dismiss, action button, hover pause, and HUD lock.',
      previewHtml: `<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center">
  <kinetix-button size="sm" onclick="document.getElementById('pg-target').success('Deployment live', { description: 'eu-west-01 healthy' })">Success</kinetix-button>
  <kinetix-button size="sm" variant="secondary" onclick="document.getElementById('pg-target').info('Sync queued', { description: '3 shards pending' })">Info</kinetix-button>
  <kinetix-button size="sm" variant="outline" onclick="document.getElementById('pg-target').warn('Latency spike', { description: 'p95 at 142ms' })">Warn</kinetix-button>
  <kinetix-button size="sm" variant="destructive" onclick="document.getElementById('pg-target').error('Deploy failed', { description: 'Healthcheck timed out', action: { label: 'Retry', onClick: () => {} } })">Error</kinetix-button>
  <kinetix-toast id="pg-target" position="bottom-right" max="3"></kinetix-toast>
</div>`,
      codeHtml: `<script src="toast/toast.js"></script>

<kinetix-toast position="bottom-right" max="3"></kinetix-toast>

<script>
  const toast = document.querySelector('kinetix-toast');
  toast.success('Deployment live', {
    description: 'eu-west-01 healthy',
    action: { label: 'Inspect', onClick: () => console.log('inspect') }
  });
</script>`,
      playground: [
        { type: 'select', attr: 'position', label: 'Position', value: 'bottom-right', options: ['bottom-right', 'bottom-left', 'top-right', 'top-left', 'top-center', 'bottom-center'] },
        { type: 'action', label: 'Clear Stack', run: (el) => el.clear() },
      ],
      attrs: [
        ['position', 'string', '"bottom-right"', 'Viewport corner or center anchor.'],
        ['max', 'number', '3', 'Maximum visible stacked toasts.'],
        ['duration', 'number', '2600', 'Auto-dismiss duration in ms (0 persists).'],
      ],
      events: [
        ['kinetix:action', 'CustomEvent<{ id, title }>', 'Fires when a toast action button is clicked.'],
      ],
      methods: [
        ['show(input, opts)', 'string', 'Shows a toast and returns its ID.'],
        ['success / error / warn / info(title, opts)', 'string', 'Variant helpers with semantic icons.'],
        ['dismiss(id) / clear() / hide()', 'void', 'Dismisses one or all toasts.'],
      ],
      parts: [
        ['stack', 'Fixed toast stack container.'],
        ['action', 'Optional action button inside a toast.'],
        ['close', 'Dismiss button.'],
      ],
      vars: [],
      keyboard: [],
    },

    badge: {
      id: 'badge',
      name: 'Badge',
      tag: 'kinetix-badge',
      category: 'Data & Feedback',
      summary: 'Live status pill (online, sync, warn, error, offline) with radar ping, click cycling, and HUD lock.',
      previewHtml: `<kinetix-badge id="pg-target" status="online" pulse>Cluster Healthy</kinetix-badge>`,
      codeHtml: `<script src="badge/badge.js"></script>

<kinetix-badge status="online" pulse>Cluster Healthy</kinetix-badge>`,
      playground: [
        { type: 'select', attr: 'status', label: 'Status', value: 'online', options: ['online', 'sync', 'warn', 'error', 'offline'] },
        { type: 'checkbox', attr: 'pulse', label: 'Pulse', value: true },
      ],
      examples: [
        {
          title: 'All Status States',
          description: 'Semantic status colors mapped to --kx-success, --kx-pri, --kx-warn, --kx-danger, and --kx-dim.',
          html: `<kinetix-badge status="online" pulse>Online</kinetix-badge>
<kinetix-badge status="sync" pulse>Syncing</kinetix-badge>
<kinetix-badge status="warn">Degraded</kinetix-badge>
<kinetix-badge status="error">Offline</kinetix-badge>
<kinetix-badge status="offline">Idle</kinetix-badge>`,
        },
      ],
      attrs: [
        ['status', '"online" | "sync" | "warn" | "error" | "offline"', '"online"', 'Semantic status color and indicator dot.'],
        ['pulse', 'boolean', 'false', 'Enables radar ping ring animation.'],
      ],
      events: [
        ['kinetix:status', 'CustomEvent<{ status }>', 'Fires when status changes.'],
      ],
      methods: [
        ['ping()', 'void', 'Triggers a radar pulse ring and HUD lock.'],
      ],
      parts: [
        ['badge', 'Interactive status pill button.'],
      ],
      vars: [],
      keyboard: [
        ['Enter / Space', 'Triggers ping() and click listeners.'],
      ],
    },

    carousel: {
      id: 'carousel',
      name: 'Carousel',
      tag: 'kinetix-carousel',
      category: 'Data & Feedback',
      summary: 'Spring-driven slide carousel with 1:1 pointer drag, velocity handoff, loop mode, and HUD lock.',
      previewHtml: `<kinetix-carousel id="pg-target" label="Region nodes">
  <div style="padding:24px 20px"><strong>Slide 01 // EU-West</strong><div style="color:var(--kx-dim);font-size:13px;margin-top:4px">Frankfurt primary cluster</div></div>
  <div style="padding:24px 20px"><strong>Slide 02 // US-East</strong><div style="color:var(--kx-dim);font-size:13px;margin-top:4px">Virginia failover cluster</div></div>
  <div style="padding:24px 20px"><strong>Slide 03 // AP-South</strong><div style="color:var(--kx-dim);font-size:13px;margin-top:4px">Singapore edge pool</div></div>
</kinetix-carousel>`,
      codeHtml: `<script src="carousel/carousel.js"></script>

<kinetix-carousel loop label="Region nodes">
  <div>Slide 1</div>
  <div>Slide 2</div>
  <div>Slide 3</div>
</kinetix-carousel>`,
      playground: [
        { type: 'checkbox', attr: 'loop', label: 'Loop', value: false },
        { type: 'checkbox', attr: 'dots', label: 'Dots', value: true },
        { type: 'action', label: 'Prev', run: (el) => el.prev() },
        { type: 'action', label: 'Next', run: (el) => el.next() },
      ],
      attrs: [
        ['index', 'number', '0', 'Active slide index.'],
        ['loop', 'boolean', 'false', 'Wraps around from last slide to first.'],
        ['orientation', '"horizontal" | "vertical"', '"horizontal"', 'Slide drag and scroll axis.'],
        ['dots', 'boolean', 'true', 'Shows pagination dots.'],
      ],
      events: [
        ['change', 'Event', 'Fires when active slide changes.'],
        ['kinetix:change', 'CustomEvent<{ index, count }>', 'Fires with slide index and total count.'],
      ],
      methods: [
        ['next() / prev() / go(index)', 'void', 'Navigates slides with spring physics.'],
      ],
      parts: [
        ['carousel / viewport / track', 'Outer shell and sliding track.'],
        ['controls / prev / next / dots / count', 'Navigation controls and indicators.'],
      ],
      vars: [
        ['--kx-carousel-height', 'auto', 'Fixed height for vertical orientation.'],
      ],
      keyboard: [
        ['ArrowLeft / ArrowRight / ArrowUp / ArrowDown / Home / End', 'Navigates slides.'],
      ],
    },

    gauge: {
      id: 'gauge',
      name: 'Gauge',
      tag: 'kinetix-gauge',
      category: 'Telemetry & Motion',
      summary: 'Radial telemetry meter with spring needle, warn/crit threshold alerts, tabular-nums readout, and HUD lock.',
      previewHtml: `<kinetix-gauge id="pg-target" value="64" min="0" max="100" warn="75" crit="90" unit="%" label="CPU Load"></kinetix-gauge>`,
      codeHtml: `<script src="gauge/gauge.js"></script>

<kinetix-gauge value="64" warn="75" crit="90" unit="%" label="CPU Load"></kinetix-gauge>`,
      playground: [
        { type: 'action', label: 'Normal (42%)', run: (el) => { el.value = 42; } },
        { type: 'action', label: 'Warn (82%)', run: (el) => { el.value = 82; } },
        { type: 'action', label: 'Crit (96%)', run: (el) => { el.value = 96; } },
        { type: 'action', label: 'Ping()', run: (el) => el.ping() },
      ],
      attrs: [
        ['value', 'number', '0', 'Current gauge reading.'],
        ['min / max', 'number', '0 / 100', 'Scale bounds.'],
        ['warn / crit', 'number', '75 / 90', 'Warning and critical threshold values.'],
        ['unit', 'string', '"%"', 'Unit suffix.'],
        ['label', 'string', '"Load"', 'Caption below readout.'],
      ],
      events: [
        ['kinetix:threshold', 'CustomEvent<{ zone, value }>', 'Fires when crossing into warn or crit zone.'],
        ['kinetix:ping', 'CustomEvent<{ value }>', 'Fires on ping().'],
      ],
      methods: [
        ['ping()', 'void', 'Triggers pulse ring and HUD lock around the dial.'],
      ],
      parts: [
        ['gauge', 'Outer SVG dial container.'],
        ['value', 'Numeric readout text.'],
        ['label', 'Caption label.'],
      ],
      vars: [
        ['--kx-gauge-size', '168px', 'Diameter of the radial gauge.'],
      ],
      keyboard: [],
    },

    terminal: {
      id: 'terminal',
      name: 'Terminal',
      tag: 'kinetix-terminal',
      category: 'Telemetry & Motion',
      summary: 'Command and log block with customizable --kx-term-* tokens, append/clear API, copy glint, and HUD lock.',
      previewHtml: `<kinetix-terminal id="pg-target" title="Deployment Log">deploy --cluster eu-west
healthcheck: 18/18 passing
telemetry: synced</kinetix-terminal>`,
      codeHtml: `<script src="terminal/terminal.js"></script>

<kinetix-terminal title="Deployment Log" prompt="$">
deploy --cluster eu-west
healthcheck: 18/18 passing
</kinetix-terminal>`,
      playground: [
        { type: 'action', label: 'Append Info', run: (el) => el.append('node eu-west-04 ready', 'ok') },
        { type: 'action', label: 'Append Warn', run: (el) => el.append('latency spike 142ms', 'warn') },
        { type: 'action', label: 'Clear', run: (el) => el.clear() },
      ],
      attrs: [
        ['title', 'string', '"Deployment Log"', 'Header bar title.'],
        ['prompt', 'string', '"$"', 'Line prefix symbol.'],
      ],
      events: [
        ['kinetix:copy', 'CustomEvent<{ text }>', 'Fires when log text is copied.'],
      ],
      methods: [
        ['append(text, level)', 'void', 'Appends a log line ("info", "ok", "warn", "err").'],
        ['clear()', 'void', 'Clears all log lines.'],
        ['copy()', 'void', 'Copies log text to clipboard with nodeGlint.'],
      ],
      parts: [
        ['terminal', 'Outer terminal frame.'],
        ['bar', 'Header bar.'],
        ['copy', 'Copy button.'],
        ['log', 'Scrollable log output area.'],
      ],
      vars: [
        ['--kx-terminal-width', '100%', 'Host width of the terminal.'],
        ['--kx-term-bg / --kx-term-bar', '#0b1224 / #111a2e', 'Terminal surface and header colors.'],
        ['--kx-term-ink / --kx-term-acc', '#e6f1ff / #00e5ff', 'Text and accent colors.'],
      ],
      keyboard: [],
    },

    robot: {
      id: 'robot',
      name: 'Robot',
      tag: 'kinetix-robot',
      category: 'Telemetry & Motion',
      summary: 'Interactive multi-part SVG mascot with 1:1 drag-and-release velocity handoff, OLED boot, 6 states, and 4 shells.',
      previewHtml: `<kinetix-robot id="pg-target" state="idle" shell="cobalt" style="--kx-robot-size:196px"></kinetix-robot>`,
      codeHtml: `<script src="robot/robot.js"></script>

<kinetix-robot state="idle" shell="cobalt"></kinetix-robot>

<script>
  const bot = document.querySelector('kinetix-robot');
  bot.addEventListener('robot:dragend', (e) => console.log(e.detail));
</script>`,
      playground: [
        { type: 'select', attr: 'state', label: 'State', value: 'idle', options: ['idle', 'wave', 'scan', 'alert', 'sleep', 'overdrive'] },
        { type: 'select', attr: 'shell', label: 'Shell', value: 'cobalt', options: ['cobalt', 'titanium', 'cyber', 'studio'] },
        { type: 'checkbox', attr: 'paused', label: 'Paused', value: false },
        { type: 'action', label: 'Boot()', run: (el) => el.boot() },
        { type: 'action', label: 'Pulse()', run: (el) => el.pulse() },
      ],
      attrs: [
        ['state', '"idle" | "wave" | "scan" | "alert" | "sleep" | "overdrive"', '"idle"', 'Animation state and OLED expression.'],
        ['shell', '"titanium" | "cyber" | "cobalt" | "studio"', '"titanium"', 'Chassis color palette.'],
        ['paused', 'boolean', 'false', 'Pauses idle motion loop.'],
        ['draggable', 'boolean', 'true', 'Enables 1:1 pointer drag and fling physics.'],
      ],
      events: [
        ['robot:dragstart / robot:dragend', 'CustomEvent<{ vx, vy }>', 'Fires on drag start and release velocity handoff.'],
        ['robot:state / robot:boot / robot:pulse', 'CustomEvent', 'Fires on state change, boot sequence, or EMP pulse.'],
      ],
      methods: [
        ['boot(silent)', 'void', 'Plays OLED boot sequence.'],
        ['pulse()', 'void', 'Triggers EMP jump and pulse ring.'],
        ['setMotionPaused(bool)', 'void', 'Pauses or resumes motion.'],
      ],
      parts: [
        ['stage', 'Interactive drag stage wrapper.'],
        ['svg', 'Multi-part vector robot SVG.'],
      ],
      vars: [
        ['--kx-robot-size', '220px', 'Rendered width/height of the robot stage.'],
      ],
      keyboard: [
        ['Enter / Space', 'Triggers EMP pulse jump.'],
      ],
    },
  };

  const PRIMITIVES = [
    {
      id: 'card',
      name: 'Card',
      classes: '.kx-card, .kx-card-header, .kx-card-title, .kx-card-description, .kx-card-action, .kx-card-content, .kx-card-footer',
      summary: 'Structured surface container with header action slot, content body, and optional bordered footer.',
      previewHtml: `<div class="kx-card" style="max-width:380px;width:100%">
  <div class="kx-card-header">
    <h3 class="kx-card-title">Deploy Cluster Node</h3>
    <p class="kx-card-description">Card header, action badge, and footer composed with Kinetix controls.</p>
    <div class="kx-card-action"><kinetix-badge status="online" pulse>Ready</kinetix-badge></div>
  </div>
  <div class="kx-card-content">
    <div class="kx-field">
      <label class="kx-field-label" for="prim-node">Node Identifier</label>
      <kinetix-input id="prim-node" value="eu-west-04" label="Node Identifier"></kinetix-input>
    </div>
  </div>
  <div class="kx-card-footer kx-border-t">
    <kinetix-button size="sm">Deploy</kinetix-button>
    <kinetix-button size="sm" variant="secondary">Cancel</kinetix-button>
  </div>
</div>`,
      codeHtml: `<div class="kx-card">
  <div class="kx-card-header">
    <h3 class="kx-card-title">Deploy Cluster Node</h3>
    <p class="kx-card-description">Supporting description.</p>
    <div class="kx-card-action"><kinetix-badge status="online">Ready</kinetix-badge></div>
  </div>
  <div class="kx-card-content">…</div>
  <div class="kx-card-footer kx-border-t">…</div>
</div>`,
    },
    {
      id: 'table',
      name: 'Table',
      classes: '.kx-table-wrap, .kx-table, tr[data-state="selected"]',
      summary: 'Responsive horizontal-scroll table wrapper with tabular-nums alignment, selected row highlight, and footer.',
      previewHtml: `<div class="kx-table-wrap" style="width:100%">
  <table class="kx-table">
    <thead><tr><th>Node</th><th>Region</th><th>Status</th><th style="text-align:right">Latency</th></tr></thead>
    <tbody>
      <tr><td><strong>edge-01</strong></td><td>eu-west-1</td><td>Healthy</td><td style="text-align:right">11 ms</td></tr>
      <tr data-state="selected"><td><strong>edge-02</strong></td><td>us-east-1</td><td>Selected</td><td style="text-align:right">18 ms</td></tr>
      <tr><td><strong>edge-03</strong></td><td>ap-south-1</td><td>Degraded</td><td style="text-align:right">124 ms</td></tr>
    </tbody>
  </table>
</div>`,
      codeHtml: `<div class="kx-table-wrap">
  <table class="kx-table">
    <thead><tr><th>Node</th><th>Status</th></tr></thead>
    <tbody>
      <tr data-state="selected"><td>edge-01</td><td>Healthy</td></tr>
    </tbody>
  </table>
</div>`,
    },
    {
      id: 'alert',
      name: 'Alert',
      classes: '.kx-alert, [data-variant="info" | "destructive"], .kx-alert-title, .kx-alert-description',
      summary: 'Callout banner for informational and destructive status messages with icon alignment.',
      previewHtml: `<div style="display:grid;gap:12px;width:100%;max-width:460px">
  <div class="kx-alert" data-variant="info" role="alert">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 7v4M8 4.8h.01"/></svg>
    <div class="kx-alert-title">Telemetry Sync Active</div>
    <div class="kx-alert-description"><p>All 40 interactive controls share one canvas loop.</p></div>
  </div>
  <div class="kx-alert" data-variant="destructive" role="alert">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M8 2.2L14.2 13H1.8L8 2.2z"/><path d="M8 6.5v3M8 11.2h.01"/></svg>
    <div class="kx-alert-title">Replica Lag Threshold</div>
    <div class="kx-alert-description"><p>Node ap-south-02 exceeded 120ms replication budget.</p></div>
  </div>
</div>`,
      codeHtml: `<div class="kx-alert" data-variant="info" role="alert">
  <svg viewBox="0 0 16 16" aria-hidden="true">…</svg>
  <div class="kx-alert-title">Telemetry Sync Active</div>
  <div class="kx-alert-description"><p>Details…</p></div>
</div>`,
    },
    {
      id: 'avatar',
      name: 'Avatar',
      classes: '.kx-avatar, [data-size="sm" | "lg"], .kx-avatar-fallback, .kx-avatar-badge, .kx-avatar-group, .kx-avatar-group-count',
      summary: 'Circular user/node avatar with fallback initials, status dot badge, and overlapping group stack.',
      previewHtml: `<div class="kx-avatar-group">
  <span class="kx-avatar" data-size="sm"><span class="kx-avatar-fallback">AL</span></span>
  <span class="kx-avatar"><span class="kx-avatar-fallback">KX</span><span class="kx-avatar-badge" title="Online"></span></span>
  <span class="kx-avatar" data-size="lg"><span class="kx-avatar-fallback">UI</span></span>
  <span class="kx-avatar-group-count">+4</span>
</div>`,
      codeHtml: `<div class="kx-avatar-group">
  <span class="kx-avatar" data-size="sm"><span class="kx-avatar-fallback">AL</span></span>
  <span class="kx-avatar"><span class="kx-avatar-fallback">KX</span><span class="kx-avatar-badge"></span></span>
  <span class="kx-avatar-group-count">+4</span>
</div>`,
    },
    {
      id: 'breadcrumb',
      name: 'Breadcrumb',
      classes: '.kx-breadcrumb, .kx-breadcrumb-list, .kx-breadcrumb-item, .kx-breadcrumb-link, .kx-breadcrumb-page, .kx-breadcrumb-separator, .kx-breadcrumb-ellipsis',
      summary: 'Semantic breadcrumb trail with accessible current-page marker and ellipsis support.',
      previewHtml: `<nav class="kx-breadcrumb" aria-label="Breadcrumb">
  <ol class="kx-breadcrumb-list">
    <li class="kx-breadcrumb-item"><a class="kx-breadcrumb-link" href="#overview">Docs</a></li>
    <li class="kx-breadcrumb-separator" aria-hidden="true">/</li>
    <li class="kx-breadcrumb-item"><span class="kx-breadcrumb-ellipsis">…</span></li>
    <li class="kx-breadcrumb-separator" aria-hidden="true">/</li>
    <li class="kx-breadcrumb-item"><span class="kx-breadcrumb-page" aria-current="page">Breadcrumb</span></li>
  </ol>
</nav>`,
      codeHtml: `<nav class="kx-breadcrumb" aria-label="Breadcrumb">
  <ol class="kx-breadcrumb-list">
    <li class="kx-breadcrumb-item"><a class="kx-breadcrumb-link" href="#overview">Docs</a></li>
    <li class="kx-breadcrumb-separator" aria-hidden="true">/</li>
    <li class="kx-breadcrumb-item"><span class="kx-breadcrumb-page" aria-current="page">Current</span></li>
  </ol>
</nav>`,
    },
    {
      id: 'kbd',
      name: 'Kbd',
      classes: '.kx-kbd, .kx-kbd-group',
      summary: 'Keyboard shortcut keycap and grouped shortcut cluster.',
      previewHtml: `<span class="kx-kbd-group"><kbd class="kx-kbd">⌘</kbd><kbd class="kx-kbd">K</kbd></span>`,
      codeHtml: `<span class="kx-kbd-group"><kbd class="kx-kbd">⌘</kbd><kbd class="kx-kbd">K</kbd></span>`,
    },
    {
      id: 'field',
      name: 'Field & Label',
      classes: '.kx-label, .kx-field-set, .kx-field-legend, .kx-field-group, .kx-field, .kx-field-label, .kx-field-description, .kx-field-separator, .kx-field-error',
      summary: 'Accessible form field layout supporting vertical, horizontal, and responsive orientations plus inline errors.',
      previewHtml: `<div class="kx-field-group" style="max-width:360px;width:100%">
  <div class="kx-field">
    <label class="kx-field-label" for="prim-slug">Cluster Slug</label>
    <kinetix-input id="prim-slug" value="eu-west-01" label="Cluster Slug"></kinetix-input>
    <p class="kx-field-description">Lowercase alphanumeric identifier.</p>
  </div>
  <div class="kx-field-separator"><span>Options</span></div>
  <div class="kx-field" data-orientation="horizontal">
    <div class="kx-field-content">
      <span class="kx-field-label">Auto-failover</span>
      <p class="kx-field-description">Promote standby replica automatically.</p>
    </div>
    <kinetix-toggle checked label="Auto-failover"></kinetix-toggle>
  </div>
</div>`,
      codeHtml: `<div class="kx-field-group">
  <div class="kx-field">
    <label class="kx-field-label" for="slug">Cluster Slug</label>
    <kinetix-input id="slug" value="eu-west-01"></kinetix-input>
    <p class="kx-field-description">Helper text.</p>
  </div>
</div>`,
    },
    {
      id: 'input-group',
      name: 'Input Group',
      classes: '.kx-input-group, .kx-input-group-addon, .kx-input-group-text, .kx-input-group-input, .kx-input-group-button',
      summary: 'Composite input bar with inline prefix/suffix text addons and action buttons.',
      previewHtml: `<div class="kx-input-group" style="max-width:360px;width:100%">
  <span class="kx-input-group-addon" data-align="inline-start"><span class="kx-input-group-text">https://</span></span>
  <input class="kx-input-group-input" type="text" value="api.kinetix.dev" aria-label="Endpoint URL">
  <span class="kx-input-group-addon" data-align="inline-end"><button class="kx-input-group-button" type="button">Ping</button></span>
</div>`,
      codeHtml: `<div class="kx-input-group">
  <span class="kx-input-group-addon" data-align="inline-start"><span class="kx-input-group-text">https://</span></span>
  <input class="kx-input-group-input" type="text" value="api.kinetix.dev" aria-label="Endpoint URL">
  <span class="kx-input-group-addon" data-align="inline-end"><button class="kx-input-group-button" type="button">Ping</button></span>
</div>`,
    },
    {
      id: 'button-group',
      name: 'Button Group',
      classes: '.kx-button-group, .kx-btn, .kx-button-group-text',
      summary: 'Joined button toolbar with active state and inline metadata label.',
      previewHtml: `<div class="kx-button-group" role="group" aria-label="View mode">
  <button class="kx-btn" type="button" data-active="true">Grid</button>
  <button class="kx-btn" type="button">List</button>
  <span class="kx-button-group-text">40 items</span>
</div>`,
      codeHtml: `<div class="kx-button-group" role="group" aria-label="View mode">
  <button class="kx-btn" type="button" data-active="true">Grid</button>
  <button class="kx-btn" type="button">List</button>
  <span class="kx-button-group-text">40 items</span>
</div>`,
    },
    {
      id: 'native-select',
      name: 'Native Select',
      classes: '.kx-native-select-wrap, .kx-native-select, .kx-native-select-icon',
      summary: 'Styled native <select> wrapper with custom chevron and dark-mode color-scheme support.',
      previewHtml: `<div class="kx-native-select-wrap" style="max-width:240px;width:100%">
  <select class="kx-native-select" aria-label="Runtime target">
    <option value="edge">Edge Worker</option>
    <option value="node">Node 24 LTS</option>
    <option value="bun">Bun Runtime</option>
  </select>
  <svg class="kx-native-select-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6"/></svg>
</div>`,
      codeHtml: `<div class="kx-native-select-wrap">
  <select class="kx-native-select" aria-label="Runtime target">
    <option value="edge">Edge Worker</option>
    <option value="node">Node 24 LTS</option>
  </select>
  <svg class="kx-native-select-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6"/></svg>
</div>`,
    },
    {
      id: 'item',
      name: 'Item',
      classes: '.kx-item-group, .kx-item, .kx-item-media, .kx-item-content, .kx-item-title, .kx-item-description, .kx-item-actions',
      summary: 'Flexible list row primitive with leading icon/media, title/description stack, and trailing actions.',
      previewHtml: `<div class="kx-item-group" role="list" style="max-width:420px;width:100%">
  <div class="kx-item" data-variant="outline" role="listitem">
    <div class="kx-item-media" data-variant="icon">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="4.5" rx="1"/><rect x="2.5" y="9" width="11" height="4.5" rx="1"/></svg>
    </div>
    <div class="kx-item-content">
      <div class="kx-item-title">Primary Cluster</div>
      <p class="kx-item-description">EU-West worker pool configuration.</p>
    </div>
    <div class="kx-item-actions"><kinetix-badge status="online">Active</kinetix-badge></div>
  </div>
</div>`,
      codeHtml: `<div class="kx-item-group" role="list">
  <div class="kx-item" data-variant="outline" role="listitem">
    <div class="kx-item-media" data-variant="icon">…</div>
    <div class="kx-item-content">
      <div class="kx-item-title">Primary Cluster</div>
      <p class="kx-item-description">EU-West worker pool.</p>
    </div>
    <div class="kx-item-actions"><kinetix-badge status="online">Active</kinetix-badge></div>
  </div>
</div>`,
    },
    {
      id: 'empty',
      name: 'Empty',
      classes: '.kx-empty, .kx-empty-header, .kx-empty-media, .kx-empty-title, .kx-empty-description, .kx-empty-content',
      summary: 'Centered empty-state container with icon well, title, description, and action slot.',
      previewHtml: `<div class="kx-empty" style="max-width:420px;width:100%">
  <div class="kx-empty-header">
    <div class="kx-empty-media" data-variant="icon">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="14" height="12" rx="2"/><path d="M3 8h14M7 12h6"/></svg>
    </div>
    <h3 class="kx-empty-title">No Snapshots Found</h3>
    <p class="kx-empty-description">Create a telemetry snapshot to inspect historical spring timings.</p>
  </div>
  <div class="kx-empty-content">
    <kinetix-button size="sm" variant="secondary">Create Snapshot</kinetix-button>
  </div>
</div>`,
      codeHtml: `<div class="kx-empty">
  <div class="kx-empty-header">
    <div class="kx-empty-media" data-variant="icon">…</div>
    <h3 class="kx-empty-title">No Snapshots Found</h3>
    <p class="kx-empty-description">Create a snapshot to begin.</p>
  </div>
  <div class="kx-empty-content"><kinetix-button>Create</kinetix-button></div>
</div>`,
    },
    {
      id: 'skeleton',
      name: 'Skeleton',
      classes: '.kx-skeleton',
      summary: 'Shimmer loading placeholder that automatically disables animation under prefers-reduced-motion.',
      previewHtml: `<div style="display:flex;align-items:center;gap:12px;width:100%;max-width:320px">
  <span class="kx-skeleton" style="width:40px;height:40px;border-radius:999px;flex:none"></span>
  <div style="display:grid;gap:8px;flex:1">
    <span class="kx-skeleton" style="height:14px;width:78%"></span>
    <span class="kx-skeleton" style="height:12px;width:52%"></span>
  </div>
</div>`,
      codeHtml: `<span class="kx-skeleton" style="width:40px;height:40px;border-radius:999px"></span>
<span class="kx-skeleton" style="height:14px;width:78%"></span>`,
    },
    {
      id: 'separator',
      name: 'Separator',
      classes: '.kx-separator, [data-orientation="vertical"]',
      summary: 'Horizontal or vertical 1px structural divider bound to --kx-line.',
      previewHtml: `<div style="display:grid;gap:14px;width:100%;max-width:320px">
  <hr class="kx-separator">
  <div style="display:flex;align-items:center;gap:10px;height:24px">
    <span class="kx-label">40 Components</span>
    <span class="kx-separator" data-orientation="vertical"></span>
    <span class="kx-label">17 Primitives</span>
    <span class="kx-separator" data-orientation="vertical"></span>
    <span class="kx-label">MIT</span>
  </div>
</div>`,
      codeHtml: `<hr class="kx-separator">
<span class="kx-separator" data-orientation="vertical"></span>`,
    },
    {
      id: 'aspect-ratio',
      name: 'Aspect Ratio',
      classes: '.kx-aspect-ratio (--kx-ratio)',
      summary: 'Responsive aspect-ratio box controlled via --kx-ratio CSS custom property.',
      previewHtml: `<div class="kx-aspect-ratio" style="--kx-ratio:16 / 9;max-width:340px;width:100%;display:grid;place-items:center;background:color-mix(in srgb, var(--kx-pri) 10%, var(--kx-card))">
  <div style="text-align:center;padding:16px">
    <div style="font:700 13px/1.2 var(--kx-mono);color:var(--kx-pri)">16 : 9 VIEWPORT</div>
    <div style="font-size:12.5px;color:var(--kx-dim);margin-top:4px">Override via <code>--kx-ratio</code></div>
  </div>
</div>`,
      codeHtml: `<div class="kx-aspect-ratio" style="--kx-ratio: 16 / 9">
  <img src="preview.png" alt="Preview">
</div>`,
    },
    {
      id: 'scroll-area',
      name: 'Scroll Area',
      classes: '.kx-scroll-area',
      summary: 'Styled scrollable container with overscroll-behavior: contain and keyboard focus ring.',
      previewHtml: `<div class="kx-scroll-area" tabindex="0" style="height:120px;max-width:360px;width:100%;padding:10px 14px" aria-label="Release log">
  <div style="display:grid;gap:8px;font-size:13px">
    <div>v2.5.0 · Documentation Browser &amp; Theme Customizer</div>
    <hr class="kx-separator">
    <div>v2.4.0 · Date Picker, Data Table, Dropzone, Toast Stack</div>
    <hr class="kx-separator">
    <div>v2.3.0 · Sidebar &amp; 17 Static Primitives</div>
    <hr class="kx-separator">
    <div>v2.2.0 · Calendar, Menubar, Navigation Menu, Resizable</div>
  </div>
</div>`,
      codeHtml: `<div class="kx-scroll-area" tabindex="0" style="height: 140px">
  …
</div>`,
    },
    {
      id: 'label',
      name: 'Label',
      classes: '.kx-label',
      summary: 'Accessible form label typography with disabled peer styling and inline spacing.',
      previewHtml: `<div style="display:grid;gap:6px">
  <label class="kx-label" for="prim-lbl-demo">Cluster Endpoint</label>
  <kinetix-input id="prim-lbl-demo" value="eu-west.kinetix.dev" label="Cluster Endpoint"></kinetix-input>
</div>`,
      codeHtml: `<label class="kx-label" for="endpoint">Cluster Endpoint</label>
<kinetix-input id="endpoint" value="eu-west.kinetix.dev"></kinetix-input>`,
    },

  ];

  return { CATEGORIES, COMPONENTS, PRIMITIVES };
})();
