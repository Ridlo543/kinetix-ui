'use client';
import * as React from 'react';

const loadedScripts = new Map();

/**
 * Idempotently loads Kinetix UI component scripts on the client.
 * Safe to call during SSR (no-op on server) and skips already-defined elements.
 */
export function loadKinetix(names, options = {}) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return Promise.resolve();
  const list = Array.isArray(names) ? names : [names];
  const basePath = (typeof options === 'string' ? options : options.basePath || '/kinetix-ui').replace(/\/+$/, '');
  const flat = typeof options === 'object' && options.flat !== undefined ? options.flat : true;

  return Promise.all(
    list.map((name) => {
      if (customElements.get(`kinetix-${name}`)) return Promise.resolve();
      const src = flat ? `${basePath}/${name}.js` : `${basePath}/${name}/${name}.js`;
      if (loadedScripts.has(src)) return loadedScripts.get(src);
      const p = new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`);
        if (existing) {
          if (customElements.get(`kinetix-${name}`)) { resolve(); return; }
          existing.addEventListener('load', () => resolve(), { once: true });
          existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
          return;
        }
        const s = document.createElement('script');
        s.src = src;
        s.async = false;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error(`Failed to load ${src}`));
        document.head.appendChild(s);
      });
      loadedScripts.set(src, p);
      return p;
    })
  ).then(() => undefined);
}

/**
 * Attaches a DOM event listener (including kinetix:* and robot:* custom events)
 * to a Kinetix element ref safely across React 18 and React 19.
 */
export function useKinetixEvent(ref, eventName, handler) {
  const latest = React.useRef(handler);
  latest.current = handler;
  React.useEffect(() => {
    const el = ref?.current;
    if (!el || !eventName) return;
    const listener = (e) => latest.current?.(e);
    el.addEventListener(eventName, listener);
    return () => el.removeEventListener(eventName, listener);
  }, [ref, eventName]);
}

const EVENT_MAP = {
  onChange: 'change',
  onInput: 'input',
  onKinetixDone: 'kinetix:done',
  onKinetixOpen: 'kinetix:open',
  onKinetixClose: 'kinetix:close',
  onKinetixSelect: 'kinetix:select',
  onKinetixChange: 'kinetix:change',
  onKinetixSort: 'kinetix:sort',
  onKinetixPage: 'kinetix:page',
  onKinetixResize: 'kinetix:resize',
  onKinetixToggle: 'kinetix:toggle',
  onKinetixThreshold: 'kinetix:threshold',
  onKinetixPing: 'kinetix:ping',
  onKinetixStatus: 'kinetix:status',
  onKinetixCopy: 'kinetix:copy',
  onKinetixComplete: 'kinetix:complete',
  onKinetixError: 'kinetix:error',
  onKinetixAction: 'kinetix:action',
  onKinetixNavigate: 'kinetix:navigate',
  onRobotPulse: 'robot:pulse',
  onRobotState: 'robot:state',
  onRobotBoot: 'robot:boot',
  onRobotDragStart: 'robot:dragstart',
  onRobotDragEnd: 'robot:dragend',
};

const ATTR_MAP = {
  className: 'class',
  pageSize: 'page-size',
  maxSize: 'max-size',
  maxFiles: 'max-files',
  openDelay: 'open-delay',
  closeDelay: 'close-delay',
  weekStartsOn: 'week-starts-on',
  captionLayout: 'caption-layout',
  mobileBreakpoint: 'mobile-breakpoint',
  doneLabel: 'done-label',
  noClose: 'no-close',
  readOnly: 'readonly',
  autoComplete: 'autocomplete',
  spellCheck: 'spellcheck',
  maxLength: 'maxlength',
};

const BOOL_ATTRS = new Set([
  'disabled', 'checked', 'open', 'multiple', 'clearable', 'searchable', 'selectable',
  'alert', 'loop', 'dots', 'compact', 'autoresize', 'mask', 'invalid', 'required',
  'readonly', 'paused', 'pulse', 'demo', 'done', 'dialog', 'no-close', 'handle', 'draggable',
]);

const PROP_KEYS = new Set([
  'columns', 'data', 'value', 'checked', 'open', 'disabled', 'selected', 'page', 'pageSize',
  'searchable', 'selectable', 'paused', 'draggable', 'state', 'shell', 'status', 'pulse',
  'multiple', 'clearable', 'alert', 'loop', 'dots', 'compact', 'autoresize', 'mask',
  'invalid', 'required', 'readOnly', 'index', 'start', 'end', 'variant', 'size', 'align', 'side',
]);

const useIsoLayoutEffect = typeof window !== 'undefined' ? React.useLayoutEffect : React.useEffect;

function createKinetixComponent(tag, displayName) {
  const Comp = React.forwardRef(function KinetixWrapper(props, forwardedRef) {
    const innerRef = React.useRef(null);
    const handlersRef = React.useRef({});
    const { children, defaultValue, defaultChecked, defaultOpen, ...rest } = props;

    const domProps = {};
    const propValues = {};
    const activeEvents = [];

    for (const [key, val] of Object.entries(rest)) {
      if (key in EVENT_MAP) {
        handlersRef.current[key] = val;
        if (typeof val === 'function') activeEvents.push([key, EVENT_MAP[key]]);
        continue;
      }
      if (key === 'columns' || key === 'data') {
        propValues[key] = val;
        continue;
      }
      if (PROP_KEYS.has(key) && val !== undefined) {
        propValues[key] = val;
      }
      const attr = ATTR_MAP[key] || key;
      if (BOOL_ATTRS.has(attr)) {
        if (val === true || val === '') domProps[attr] = '';
        continue;
      }
      if (Array.isArray(val)) {
        domProps[attr] = val.join(',');
        continue;
      }
      if (val !== undefined && val !== null) {
        domProps[attr] = val;
      }
    }

    if (defaultValue !== undefined && !('value' in rest)) domProps.value = defaultValue;
    if (defaultChecked && !('checked' in rest)) domProps.checked = '';
    if (defaultOpen && !('open' in rest)) domProps.open = '';

    const setRef = React.useCallback((node) => {
      innerRef.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    }, [forwardedRef]);

    const latestPropsRef = React.useRef(propValues);
    latestPropsRef.current = propValues;

    const applyProps = React.useCallback((el, vals) => {
      for (const [k, v] of Object.entries(vals)) {
        if (Object.prototype.hasOwnProperty.call(el, k)) delete el[k];
        if (k === 'value' && Array.isArray(v)) {
          const cur = Array.isArray(el.value) ? el.value.join(',') : String(el.value ?? '');
          if (cur !== v.join(',')) el.value = v;
        } else if (el[k] !== v) {
          el[k] = v;
        }
      }
    }, []);

    useIsoLayoutEffect(() => {
      const el = innerRef.current;
      if (!el) return;
      if (customElements.get(tag)) {
        applyProps(el, propValues);
      } else {
        let cancelled = false;
        customElements.whenDefined(tag).then(() => {
          if (!cancelled && innerRef.current) applyProps(innerRef.current, latestPropsRef.current);
        });
        return () => { cancelled = true; };
      }
    });

    const eventSig = activeEvents.map(([k]) => k).join('|');
    React.useEffect(() => {
      const el = innerRef.current;
      if (!el || !activeEvents.length) return;
      const cleanups = activeEvents.map(([propKey, domEvent]) => {
        const fn = (e) => handlersRef.current[propKey]?.(e);
        el.addEventListener(domEvent, fn);
        return () => el.removeEventListener(domEvent, fn);
      });
      return () => cleanups.forEach((off) => off());
    }, [eventSig]);

    return React.createElement(tag, { ...domProps, ref: setRef }, children);
  });
  Comp.displayName = displayName;
  return Comp;
}

export const KinetixButton = createKinetixComponent('kinetix-button', 'KinetixButton');
export const KinetixToggle = createKinetixComponent('kinetix-toggle', 'KinetixToggle');
export const KinetixToggleGroup = createKinetixComponent('kinetix-toggle-group', 'KinetixToggleGroup');
export const KinetixCheckbox = createKinetixComponent('kinetix-checkbox', 'KinetixCheckbox');
export const KinetixRadio = createKinetixComponent('kinetix-radio', 'KinetixRadio');
export const KinetixInput = createKinetixComponent('kinetix-input', 'KinetixInput');
export const KinetixTextarea = createKinetixComponent('kinetix-textarea', 'KinetixTextarea');
export const KinetixInputOtp = createKinetixComponent('kinetix-input-otp', 'KinetixInputOtp');
export const KinetixSlider = createKinetixComponent('kinetix-slider', 'KinetixSlider');
export const KinetixRating = createKinetixComponent('kinetix-rating', 'KinetixRating');
export const KinetixDropzone = createKinetixComponent('kinetix-dropzone', 'KinetixDropzone');
export const KinetixSelect = createKinetixComponent('kinetix-select', 'KinetixSelect');
export const KinetixCombobox = createKinetixComponent('kinetix-combobox', 'KinetixCombobox');
export const KinetixCalendar = createKinetixComponent('kinetix-calendar', 'KinetixCalendar');
export const KinetixDatePicker = createKinetixComponent('kinetix-date-picker', 'KinetixDatePicker');
export const KinetixCommand = createKinetixComponent('kinetix-command', 'KinetixCommand');
export const KinetixDialog = createKinetixComponent('kinetix-dialog', 'KinetixDialog');
export const KinetixDrawer = createKinetixComponent('kinetix-drawer', 'KinetixDrawer');
export const KinetixPopover = createKinetixComponent('kinetix-popover', 'KinetixPopover');
export const KinetixTooltip = createKinetixComponent('kinetix-tooltip', 'KinetixTooltip');
export const KinetixHoverCard = createKinetixComponent('kinetix-hover-card', 'KinetixHoverCard');
export const KinetixDropdownMenu = createKinetixComponent('kinetix-dropdown-menu', 'KinetixDropdownMenu');
export const KinetixContextMenu = createKinetixComponent('kinetix-context-menu', 'KinetixContextMenu');
export const KinetixTabs = createKinetixComponent('kinetix-tabs', 'KinetixTabs');
export const KinetixAccordion = createKinetixComponent('kinetix-accordion', 'KinetixAccordion');
export const KinetixCollapsible = createKinetixComponent('kinetix-collapsible', 'KinetixCollapsible');
export const KinetixPagination = createKinetixComponent('kinetix-pagination', 'KinetixPagination');
export const KinetixMenubar = createKinetixComponent('kinetix-menubar', 'KinetixMenubar');
export const KinetixNavigationMenu = createKinetixComponent('kinetix-navigation-menu', 'KinetixNavigationMenu');
export const KinetixResizable = createKinetixComponent('kinetix-resizable', 'KinetixResizable');
export const KinetixSidebar = createKinetixComponent('kinetix-sidebar', 'KinetixSidebar');
export const KinetixDataTable = createKinetixComponent('kinetix-data-table', 'KinetixDataTable');
export const KinetixProgress = createKinetixComponent('kinetix-progress', 'KinetixProgress');
export const KinetixSpinner = createKinetixComponent('kinetix-spinner', 'KinetixSpinner');
export const KinetixToast = createKinetixComponent('kinetix-toast', 'KinetixToast');
export const KinetixBadge = createKinetixComponent('kinetix-badge', 'KinetixBadge');
export const KinetixCarousel = createKinetixComponent('kinetix-carousel', 'KinetixCarousel');
export const KinetixGauge = createKinetixComponent('kinetix-gauge', 'KinetixGauge');
export const KinetixTerminal = createKinetixComponent('kinetix-terminal', 'KinetixTerminal');
export const KinetixRobot = createKinetixComponent('kinetix-robot', 'KinetixRobot');
