// Kinetix UI TypeScript Definitions (DOM, Custom Elements, Events, and KinetixFX API)

export type KinetixThemePreset = 'titanium' | 'emerald' | 'amber' | 'violet';
export type KinetixSize = 'sm' | 'md' | 'lg';
export type KinetixButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
export type KinetixAlign = 'start' | 'center' | 'end';
export type KinetixBadgeStatus = 'online' | 'sync' | 'warn' | 'error' | 'offline';
export type KinetixRobotState = 'idle' | 'wave' | 'scan' | 'alert' | 'sleep' | 'overdrive';
export type KinetixRobotShell = 'titanium' | 'cyber' | 'cobalt' | 'studio';
export type KinetixToastPosition = 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'top-center' | 'bottom-center';
export type KinetixToastVariant = 'default' | 'success' | 'error' | 'warn' | 'info';

export interface KinetixToastOptions {
  description?: string;
  variant?: KinetixToastVariant;
  duration?: number;
  action?: { label: string; onClick?: () => void };
}

export interface KinetixDataTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  type?: 'string' | 'number';
  align?: 'left' | 'center' | 'right';
}

export interface KinetixTabsChangeDetail { index: number; value: string; label: string; }
export interface KinetixSelectDetail { value: string; label: string; menu?: string; type?: string; checked?: boolean; }
export interface KinetixAccordionChangeDetail { index: number; open: boolean; value: string; }
export interface KinetixDialogCloseDetail { reason: string; }
export interface KinetixCalendarChangeDetail { value: string; start: string; end: string; }
export interface KinetixDataTableSortDetail { key: string; direction: 'asc' | 'desc'; }
export interface KinetixDataTableSelectDetail { selected: Record<string, unknown>[]; }
export interface KinetixDataTablePageDetail { page: number; }
export interface KinetixDropzoneChangeDetail { files: File[]; }
export interface KinetixDropzoneErrorDetail { errors: string[]; }
export interface KinetixRobotDragDetail { vx: number; vy: number; }
export interface KinetixGaugeThresholdDetail { zone: 'normal' | 'warn' | 'crit'; value: number; }
export interface KinetixBadgeStatusDetail { status: KinetixBadgeStatus; }
export interface KinetixResizableDetail { sizes: number[]; }
export interface KinetixPaginationDetail { page: number; total: number; }
export interface KinetixCarouselDetail { index: number; count: number; }
export interface KinetixToastActionDetail { id: string; title: string; }
export interface KinetixToggleGroupDetail { value: string | string[]; }
export interface KinetixCollapsibleDetail { open: boolean; }
export interface KinetixSidebarSelectDetail { value: string; label: string; }
export interface KinetixSidebarToggleDetail { open: boolean; }
export interface KinetixNavigationDetail { href: string; label: string; }
export interface KinetixTerminalCopyDetail { text: string; }
export interface KinetixOtpCompleteDetail { value: string; }

export interface KinetixFXApi {
  readonly version: number;
  paused: boolean;
  fx: boolean;
  readonly calm: boolean;
  readonly now: number;
  readonly P: { fill: string; shade: string; line: string; accent: string; ink: string };
  readonly themes: Record<KinetixThemePreset, Record<string, string | null>>;
  syncTheme(): void;
  setTheme(theme: KinetixThemePreset | Record<string, string | null> | null, target?: HTMLElement): void;
}

export interface KinetixButtonElement extends HTMLElement {
  variant: KinetixButtonVariant;
  size: KinetixSize;
  readonly primary: boolean;
  disabled: boolean;
  done(hold?: number): void;
  impact(): void;
}

export interface KinetixToggleElement extends HTMLElement {
  checked: boolean;
  disabled: boolean;
  readonly value: string;
  flip(): void;
}

export interface KinetixToggleGroupElement extends HTMLElement {
  type: 'single' | 'multiple';
  disabled: boolean;
  readonly required: boolean;
  value: string | string[];
}

export interface KinetixCheckboxElement extends HTMLElement {
  checked: boolean;
  disabled: boolean;
  readonly value: string;
}

export interface KinetixRadioElement extends HTMLElement {
  value: string;
  disabled: boolean;
}

export interface KinetixInputElement extends HTMLElement {
  value: string;
  disabled: boolean;
}

export interface KinetixTextareaElement extends HTMLElement {
  value: string;
  disabled: boolean;
  readOnly: boolean;
  invalid: boolean;
  autoresize: boolean;
}

export interface KinetixInputOtpElement extends HTMLElement {
  readonly length: number;
  value: string;
  disabled: boolean;
  invalid: boolean;
  mask: boolean;
}

export interface KinetixSliderElement extends HTMLElement {
  value: number;
  readonly valueAsNumber: number;
  disabled: boolean;
}

export interface KinetixRatingElement extends HTMLElement {
  value: number;
  disabled: boolean;
  set(n: number, quiet?: boolean): void;
}

export interface KinetixDropzoneElement extends HTMLElement {
  multiple: boolean;
  disabled: boolean;
  readonly maxSize: number;
  readonly maxFiles: number;
  readonly files: File[];
  addFiles(fileList: FileList | File[], quiet?: boolean): void;
  removeFile(index: number): void;
  clear(): void;
}

export interface KinetixSelectElement extends HTMLElement {
  value: string;
  open: boolean;
  disabled: boolean;
  selectValue(v: string, quiet?: boolean): void;
}

export interface KinetixComboboxElement extends HTMLElement {
  readonly multiple: boolean;
  open: boolean;
  disabled: boolean;
  value: string | string[];
}

export interface KinetixCalendarElement extends HTMLElement {
  readonly mode: 'single' | 'range';
  value: string;
  start: string;
  end: string;
  disabled: boolean;
  shiftMonth(delta: number): void;
}

export interface KinetixDatePickerElement extends HTMLElement {
  readonly mode: 'single' | 'range';
  open: boolean;
  disabled: boolean;
  start: string;
  end: string;
  value: string;
}

export interface KinetixCommandElement extends HTMLElement {
  open: boolean;
  dialog: boolean;
  value: string;
  show(): void;
  close(): void;
  toggle(): void;
}

export interface KinetixDialogElement extends HTMLElement {
  open: boolean;
  alert: boolean;
  show(): void;
  close(reason?: string): void;
  toggle(): void;
}

export interface KinetixDrawerElement extends HTMLElement {
  open: boolean;
  side: 'right' | 'bottom';
  show(): void;
  close(): void;
  toggle(): void;
}

export interface KinetixPopoverElement extends HTMLElement {
  open: boolean;
  disabled: boolean;
  align: KinetixAlign;
  show(): void;
  close(): void;
  toggle(): void;
}

export interface KinetixTooltipElement extends HTMLElement {
  readonly open: boolean;
  show(on?: boolean): void;
  hide(): void;
}

export interface KinetixHoverCardElement extends HTMLElement {
  open: boolean;
  disabled: boolean;
  align: KinetixAlign;
  readonly openDelay: number;
  readonly closeDelay: number;
  show(): void;
}

export interface KinetixDropdownMenuElement extends HTMLElement {
  open: boolean;
  disabled: boolean;
  align: KinetixAlign;
}

export interface KinetixContextMenuElement extends HTMLElement {
  open: boolean;
  disabled: boolean;
}

export interface KinetixTabsElement extends HTMLElement {
  selected: number;
  readonly value: string;
  go(index: number, quiet?: boolean): void;
}

export interface KinetixAccordionElement extends HTMLElement {
  readonly type: 'single' | 'multiple';
  readonly collapsible: boolean;
  readonly value: string | string[];
  open(index: number): void;
  close(index: number): void;
  toggle(index: number): void;
}

export interface KinetixCollapsibleElement extends HTMLElement {
  open: boolean;
  disabled: boolean;
  show(): void;
  close(): void;
  toggle(): void;
}

export interface KinetixPaginationElement extends HTMLElement {
  total: number;
  page: number;
  readonly siblings: number;
  disabled: boolean;
  go(nextPage: number, focusPage?: boolean): void;
}

export interface KinetixMenubarElement extends HTMLElement {
  disabled: boolean;
  readonly openIndex: number;
}

export interface KinetixNavigationMenuElement extends HTMLElement {
  readonly openDelay: number;
  readonly closeDelay: number;
  readonly activeIndex: number;
  openMenu(index: number): void;
}

export interface KinetixResizableElement extends HTMLElement {
  readonly orientation: 'horizontal' | 'vertical';
  disabled: boolean;
  readonly sizes: number[];
  resetSizes(): void;
}

export interface KinetixSidebarElement extends HTMLElement {
  open: boolean;
  readonly collapsible: 'icon' | 'offcanvas' | 'none';
  readonly side: 'left' | 'right';
  value: string;
  readonly mobileBreakpoint: number;
  show(): void;
  close(): void;
  toggle(): void;
}

export interface KinetixDataTableElement extends HTMLElement {
  searchable: boolean;
  selectable: boolean;
  pageSize: number;
  page: number;
  columns: KinetixDataTableColumn[];
  data: Record<string, unknown>[];
  readonly selectedRows: Record<string, unknown>[];
}

export interface KinetixProgressElement extends HTMLElement {
  value: number;
  readonly done: boolean;
  set(n: number, instant?: boolean): void;
  reset(): void;
}

export interface KinetixSpinnerElement extends HTMLElement {
  size: KinetixSize;
  variant: 'ring' | 'orbit' | 'bars';
  paused: boolean;
  done: boolean;
  complete(): void;
  reset(): void;
}

export interface KinetixToastElement extends HTMLElement {
  readonly open: boolean;
  readonly count: number;
  readonly max: number;
  readonly defaultDuration: number;
  show(input: string | ({ title: string } & KinetixToastOptions), opts?: KinetixToastOptions): string;
  success(title: string, opts?: KinetixToastOptions): string;
  error(title: string, opts?: KinetixToastOptions): string;
  warn(title: string, opts?: KinetixToastOptions): string;
  info(title: string, opts?: KinetixToastOptions): string;
  dismiss(id: string): void;
  clear(): void;
  hide(): void;
}

export interface KinetixBadgeElement extends HTMLElement {
  status: KinetixBadgeStatus;
  pulse: boolean;
  ping(): void;
}

export interface KinetixCarouselElement extends HTMLElement {
  index: number;
  loop: boolean;
  readonly orientation: 'horizontal' | 'vertical';
  readonly count: number;
  next(): void;
  prev(): void;
  go(index: number): void;
}

export interface KinetixGaugeElement extends HTMLElement {
  readonly min: number;
  readonly max: number;
  readonly warn: number;
  readonly crit: number;
  value: number;
  ping(): void;
}

export interface KinetixTerminalElement extends HTMLElement {
  prompt: string;
  append(text: string, level?: 'info' | 'ok' | 'warn' | 'err'): void;
  clear(): void;
  copy(): void;
}

export interface KinetixRobotElement extends HTMLElement {
  state: KinetixRobotState;
  shell: KinetixRobotShell;
  paused: boolean;
  draggable: boolean;
  setMotionPaused(paused: boolean): void;
  boot(silent?: boolean): void;
  pulse(): void;
}

export interface KinetixElementTagMap {
  'kinetix-button': KinetixButtonElement;
  'kinetix-toggle': KinetixToggleElement;
  'kinetix-toggle-group': KinetixToggleGroupElement;
  'kinetix-checkbox': KinetixCheckboxElement;
  'kinetix-radio': KinetixRadioElement;
  'kinetix-input': KinetixInputElement;
  'kinetix-textarea': KinetixTextareaElement;
  'kinetix-input-otp': KinetixInputOtpElement;
  'kinetix-slider': KinetixSliderElement;
  'kinetix-rating': KinetixRatingElement;
  'kinetix-dropzone': KinetixDropzoneElement;
  'kinetix-select': KinetixSelectElement;
  'kinetix-combobox': KinetixComboboxElement;
  'kinetix-calendar': KinetixCalendarElement;
  'kinetix-date-picker': KinetixDatePickerElement;
  'kinetix-command': KinetixCommandElement;
  'kinetix-dialog': KinetixDialogElement;
  'kinetix-drawer': KinetixDrawerElement;
  'kinetix-popover': KinetixPopoverElement;
  'kinetix-tooltip': KinetixTooltipElement;
  'kinetix-hover-card': KinetixHoverCardElement;
  'kinetix-dropdown-menu': KinetixDropdownMenuElement;
  'kinetix-context-menu': KinetixContextMenuElement;
  'kinetix-tabs': KinetixTabsElement;
  'kinetix-accordion': KinetixAccordionElement;
  'kinetix-collapsible': KinetixCollapsibleElement;
  'kinetix-pagination': KinetixPaginationElement;
  'kinetix-menubar': KinetixMenubarElement;
  'kinetix-navigation-menu': KinetixNavigationMenuElement;
  'kinetix-resizable': KinetixResizableElement;
  'kinetix-sidebar': KinetixSidebarElement;
  'kinetix-data-table': KinetixDataTableElement;
  'kinetix-progress': KinetixProgressElement;
  'kinetix-spinner': KinetixSpinnerElement;
  'kinetix-toast': KinetixToastElement;
  'kinetix-badge': KinetixBadgeElement;
  'kinetix-carousel': KinetixCarouselElement;
  'kinetix-gauge': KinetixGaugeElement;
  'kinetix-terminal': KinetixTerminalElement;
  'kinetix-robot': KinetixRobotElement;
}

export interface KinetixElementAttributes {
  'kinetix-button': { variant?: KinetixButtonVariant; size?: KinetixSize; type?: 'button' | 'submit' | 'reset'; disabled?: boolean };
  'kinetix-toggle': { checked?: boolean; disabled?: boolean; label?: string; name?: string; value?: string };
  'kinetix-toggle-group': { type?: 'single' | 'multiple'; value?: string; variant?: 'default' | 'outline'; size?: 'sm' | 'md'; spacing?: string | boolean; disabled?: boolean; required?: boolean; label?: string; name?: string };
  'kinetix-checkbox': { checked?: boolean; disabled?: boolean; name?: string; value?: string };
  'kinetix-radio': { value?: string; disabled?: boolean; label?: string; name?: string };
  'kinetix-input': { value?: string; placeholder?: string; type?: string; size?: KinetixSize; autocomplete?: string; spellcheck?: boolean | 'true' | 'false'; label?: string; name?: string; disabled?: boolean };
  'kinetix-textarea': { value?: string; placeholder?: string; rows?: number | string; maxlength?: number | string; autoresize?: boolean; invalid?: boolean; readonly?: boolean; disabled?: boolean; label?: string; name?: string };
  'kinetix-input-otp': { length?: number | string; groups?: string; value?: string; pattern?: 'digits' | 'alphanumeric'; mask?: boolean; invalid?: boolean; disabled?: boolean; label?: string; name?: string };
  'kinetix-slider': { value?: number | string; min?: number | string; max?: number | string; step?: number | string; unit?: string; label?: string; name?: string; disabled?: boolean };
  'kinetix-rating': { value?: number | string; label?: string; name?: string; disabled?: boolean };
  'kinetix-dropzone': { accept?: string; multiple?: boolean; 'max-size'?: number | string; 'max-files'?: number | string; disabled?: boolean; label?: string; hint?: string; name?: string };
  'kinetix-select': { value?: string; size?: KinetixSize; placeholder?: string; open?: boolean; disabled?: boolean; label?: string; name?: string };
  'kinetix-combobox': { value?: string; multiple?: boolean; clearable?: boolean; placeholder?: string; empty?: string; open?: boolean; disabled?: boolean; label?: string; name?: string };
  'kinetix-calendar': { mode?: 'single' | 'range'; value?: string; start?: string; end?: string; month?: string; min?: string; max?: string; 'week-starts-on'?: number | string; 'caption-layout'?: 'label' | 'dropdown'; disabled?: boolean; label?: string; name?: string };
  'kinetix-date-picker': { mode?: 'single' | 'range'; value?: string; start?: string; end?: string; min?: string; max?: string; 'week-starts-on'?: number | string; 'caption-layout'?: 'label' | 'dropdown'; placeholder?: string; clearable?: boolean; locale?: string; open?: boolean; disabled?: boolean; label?: string; name?: string };
  'kinetix-command': { open?: boolean; dialog?: boolean; placeholder?: string; empty?: string; title?: string };
  'kinetix-dialog': { open?: boolean; alert?: boolean; title?: string; description?: string; 'no-close'?: boolean };
  'kinetix-drawer': { open?: boolean; side?: 'right' | 'bottom'; title?: string };
  'kinetix-popover': { open?: boolean; disabled?: boolean; align?: KinetixAlign; title?: string; description?: string; label?: string };
  'kinetix-tooltip': { text?: string; label?: string };
  'kinetix-hover-card': { open?: boolean; disabled?: boolean; align?: KinetixAlign; 'open-delay'?: number | string; 'close-delay'?: number | string; label?: string };
  'kinetix-dropdown-menu': { open?: boolean; disabled?: boolean; align?: KinetixAlign; label?: string };
  'kinetix-context-menu': { open?: boolean; disabled?: boolean; label?: string };
  'kinetix-tabs': { selected?: number | string; label?: string };
  'kinetix-accordion': { type?: 'single' | 'multiple'; collapsible?: boolean | 'true' | 'false' };
  'kinetix-collapsible': { open?: boolean; disabled?: boolean; label?: string };
  'kinetix-pagination': { total?: number | string; page?: number | string; siblings?: number | string; compact?: boolean; disabled?: boolean; label?: string };
  'kinetix-menubar': { disabled?: boolean; label?: string };
  'kinetix-navigation-menu': { label?: string; 'open-delay'?: number | string; 'close-delay'?: number | string };
  'kinetix-resizable': { orientation?: 'horizontal' | 'vertical'; handle?: boolean; disabled?: boolean; label?: string };
  'kinetix-sidebar': { open?: boolean; collapsible?: 'icon' | 'offcanvas' | 'none'; side?: 'left' | 'right'; variant?: 'sidebar' | 'floating' | 'inset'; value?: string; 'mobile-breakpoint'?: number | string; label?: string };
  'kinetix-data-table': { searchable?: boolean; selectable?: boolean; 'page-size'?: number | string; placeholder?: string; empty?: string; label?: string };
  'kinetix-progress': { value?: number | string; demo?: boolean; label?: string; 'done-label'?: string };
  'kinetix-spinner': { size?: KinetixSize; variant?: 'ring' | 'orbit' | 'bars'; paused?: boolean; done?: boolean; label?: string };
  'kinetix-toast': { position?: KinetixToastPosition; max?: number | string; duration?: number | string; message?: string };
  'kinetix-badge': { status?: KinetixBadgeStatus; pulse?: boolean };
  'kinetix-carousel': { index?: number | string; loop?: boolean; orientation?: 'horizontal' | 'vertical'; dots?: boolean; label?: string };
  'kinetix-gauge': { value?: number | string; min?: number | string; max?: number | string; warn?: number | string; crit?: number | string; unit?: string; label?: string };
  'kinetix-terminal': { title?: string; prompt?: string };
  'kinetix-robot': { state?: KinetixRobotState; shell?: KinetixRobotShell; paused?: boolean; draggable?: boolean };
}

declare global {
  interface Window {
    KinetixFX?: KinetixFXApi;
  }
  interface HTMLElementTagNameMap extends KinetixElementTagMap {}
}
