import type * as React from 'react';
import type {
  KinetixAccordionChangeDetail,
  KinetixAccordionElement,
  KinetixAlign,
  KinetixBadgeElement,
  KinetixBadgeStatus,
  KinetixBadgeStatusDetail,
  KinetixButtonElement,
  KinetixButtonVariant,
  KinetixCalendarChangeDetail,
  KinetixCalendarElement,
  KinetixCarouselDetail,
  KinetixCarouselElement,
  KinetixCheckboxElement,
  KinetixCollapsibleDetail,
  KinetixCollapsibleElement,
  KinetixComboboxElement,
  KinetixCommandElement,
  KinetixContextMenuElement,
  KinetixDataTableColumn,
  KinetixDataTableElement,
  KinetixDataTablePageDetail,
  KinetixDataTableSelectDetail,
  KinetixDataTableSortDetail,
  KinetixDatePickerElement,
  KinetixDialogCloseDetail,
  KinetixDialogElement,
  KinetixDrawerElement,
  KinetixDropdownMenuElement,
  KinetixDropzoneChangeDetail,
  KinetixDropzoneElement,
  KinetixDropzoneErrorDetail,
  KinetixGaugeElement,
  KinetixGaugeThresholdDetail,
  KinetixHoverCardElement,
  KinetixInputElement,
  KinetixInputOtpElement,
  KinetixMenubarElement,
  KinetixNavigationDetail,
  KinetixNavigationMenuElement,
  KinetixOtpCompleteDetail,
  KinetixPaginationDetail,
  KinetixPaginationElement,
  KinetixPopoverElement,
  KinetixProgressElement,
  KinetixRadioElement,
  KinetixRatingElement,
  KinetixResizableDetail,
  KinetixResizableElement,
  KinetixRobotDragDetail,
  KinetixRobotElement,
  KinetixRobotShell,
  KinetixRobotState,
  KinetixSelectDetail,
  KinetixSelectElement,
  KinetixSidebarElement,
  KinetixSidebarSelectDetail,
  KinetixSidebarToggleDetail,
  KinetixSize,
  KinetixSliderElement,
  KinetixSpinnerElement,
  KinetixTabsChangeDetail,
  KinetixTabsElement,
  KinetixTerminalCopyDetail,
  KinetixTerminalElement,
  KinetixTextareaElement,
  KinetixToastActionDetail,
  KinetixToastElement,
  KinetixToastPosition,
  KinetixToggleElement,
  KinetixToggleGroupDetail,
  KinetixToggleGroupElement,
  KinetixTooltipElement,
} from '../types/kinetix';

export * from '../types/kinetix';

export interface LoadKinetixOptions {
  basePath?: string;
  flat?: boolean;
}

export declare function loadKinetix(names: string | string[], options?: string | LoadKinetixOptions): Promise<void>;
export declare function useKinetixEvent<E extends HTMLElement, D = unknown>(
  ref: React.RefObject<E | null>,
  eventName: string,
  handler: ((event: CustomEvent<D>) => void) | undefined
): void;

type BaseProps<E extends HTMLElement> = Omit<React.HTMLAttributes<E>, 'onChange' | 'onInput'> & {
  children?: React.ReactNode;
  slot?: string;
  part?: string;
};

export declare const KinetixButton: React.ForwardRefExoticComponent<
  BaseProps<KinetixButtonElement> & {
    variant?: KinetixButtonVariant;
    size?: KinetixSize;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
  } & React.RefAttributes<KinetixButtonElement>
>;

export declare const KinetixToggle: React.ForwardRefExoticComponent<
  BaseProps<KinetixToggleElement> & {
    checked?: boolean;
    defaultChecked?: boolean;
    disabled?: boolean;
    label?: string;
    name?: string;
    value?: string;
    onChange?: (event: Event) => void;
  } & React.RefAttributes<KinetixToggleElement>
>;

export declare const KinetixToggleGroup: React.ForwardRefExoticComponent<
  BaseProps<KinetixToggleGroupElement> & {
    type?: 'single' | 'multiple';
    value?: string | string[];
    defaultValue?: string;
    variant?: 'default' | 'outline';
    size?: 'sm' | 'md';
    spacing?: string | boolean;
    disabled?: boolean;
    required?: boolean;
    label?: string;
    name?: string;
    onChange?: (event: Event) => void;
    onKinetixChange?: (event: CustomEvent<KinetixToggleGroupDetail>) => void;
  } & React.RefAttributes<KinetixToggleGroupElement>
>;

export declare const KinetixCheckbox: React.ForwardRefExoticComponent<
  BaseProps<KinetixCheckboxElement> & {
    checked?: boolean;
    defaultChecked?: boolean;
    disabled?: boolean;
    name?: string;
    value?: string;
    onChange?: (event: Event) => void;
  } & React.RefAttributes<KinetixCheckboxElement>
>;

export declare const KinetixRadio: React.ForwardRefExoticComponent<
  BaseProps<KinetixRadioElement> & {
    value?: string;
    defaultValue?: string;
    disabled?: boolean;
    label?: string;
    name?: string;
    onChange?: (event: Event) => void;
  } & React.RefAttributes<KinetixRadioElement>
>;

export declare const KinetixInput: React.ForwardRefExoticComponent<
  BaseProps<KinetixInputElement> & {
    value?: string;
    defaultValue?: string;
    placeholder?: string;
    type?: string;
    size?: KinetixSize;
    autoComplete?: string;
    spellCheck?: boolean;
    label?: string;
    name?: string;
    disabled?: boolean;
    onInput?: (event: Event) => void;
    onChange?: (event: Event) => void;
  } & React.RefAttributes<KinetixInputElement>
>;

export declare const KinetixTextarea: React.ForwardRefExoticComponent<
  BaseProps<KinetixTextareaElement> & {
    value?: string;
    defaultValue?: string;
    placeholder?: string;
    rows?: number;
    maxLength?: number;
    autoresize?: boolean;
    invalid?: boolean;
    readOnly?: boolean;
    disabled?: boolean;
    label?: string;
    name?: string;
    onInput?: (event: Event) => void;
    onChange?: (event: Event) => void;
  } & React.RefAttributes<KinetixTextareaElement>
>;

export declare const KinetixInputOtp: React.ForwardRefExoticComponent<
  BaseProps<KinetixInputOtpElement> & {
    length?: number;
    groups?: string;
    value?: string;
    defaultValue?: string;
    pattern?: 'digits' | 'alphanumeric';
    mask?: boolean;
    invalid?: boolean;
    disabled?: boolean;
    label?: string;
    name?: string;
    onInput?: (event: Event) => void;
    onChange?: (event: Event) => void;
    onKinetixComplete?: (event: CustomEvent<KinetixOtpCompleteDetail>) => void;
  } & React.RefAttributes<KinetixInputOtpElement>
>;

export declare const KinetixSlider: React.ForwardRefExoticComponent<
  BaseProps<KinetixSliderElement> & {
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    unit?: string;
    label?: string;
    name?: string;
    disabled?: boolean;
    onInput?: (event: Event) => void;
    onChange?: (event: Event) => void;
  } & React.RefAttributes<KinetixSliderElement>
>;

export declare const KinetixRating: React.ForwardRefExoticComponent<
  BaseProps<KinetixRatingElement> & {
    value?: number;
    defaultValue?: number;
    label?: string;
    name?: string;
    disabled?: boolean;
    onChange?: (event: Event) => void;
  } & React.RefAttributes<KinetixRatingElement>
>;

export declare const KinetixDropzone: React.ForwardRefExoticComponent<
  BaseProps<KinetixDropzoneElement> & {
    accept?: string;
    multiple?: boolean;
    maxSize?: number;
    maxFiles?: number;
    disabled?: boolean;
    label?: string;
    hint?: string;
    name?: string;
    onChange?: (event: Event) => void;
    onKinetixChange?: (event: CustomEvent<KinetixDropzoneChangeDetail>) => void;
    onKinetixError?: (event: CustomEvent<KinetixDropzoneErrorDetail>) => void;
  } & React.RefAttributes<KinetixDropzoneElement>
>;

export declare const KinetixSelect: React.ForwardRefExoticComponent<
  BaseProps<KinetixSelectElement> & {
    value?: string;
    defaultValue?: string;
    size?: KinetixSize;
    placeholder?: string;
    open?: boolean;
    disabled?: boolean;
    label?: string;
    name?: string;
    onInput?: (event: Event) => void;
    onChange?: (event: Event) => void;
  } & React.RefAttributes<KinetixSelectElement>
>;

export declare const KinetixCombobox: React.ForwardRefExoticComponent<
  BaseProps<KinetixComboboxElement> & {
    value?: string | string[];
    defaultValue?: string;
    multiple?: boolean;
    clearable?: boolean;
    placeholder?: string;
    empty?: string;
    open?: boolean;
    disabled?: boolean;
    label?: string;
    name?: string;
    onChange?: (event: Event) => void;
    onKinetixOpen?: (event: CustomEvent) => void;
    onKinetixClose?: (event: CustomEvent) => void;
  } & React.RefAttributes<KinetixComboboxElement>
>;

export declare const KinetixCalendar: React.ForwardRefExoticComponent<
  BaseProps<KinetixCalendarElement> & {
    mode?: 'single' | 'range';
    value?: string;
    defaultValue?: string;
    start?: string;
    end?: string;
    month?: string;
    min?: string;
    max?: string;
    weekStartsOn?: number;
    captionLayout?: 'label' | 'dropdown';
    disabled?: boolean;
    label?: string;
    name?: string;
    onChange?: (event: Event) => void;
    onKinetixChange?: (event: CustomEvent<KinetixCalendarChangeDetail>) => void;
  } & React.RefAttributes<KinetixCalendarElement>
>;

export declare const KinetixDatePicker: React.ForwardRefExoticComponent<
  BaseProps<KinetixDatePickerElement> & {
    mode?: 'single' | 'range';
    value?: string;
    defaultValue?: string;
    start?: string;
    end?: string;
    min?: string;
    max?: string;
    weekStartsOn?: number;
    captionLayout?: 'label' | 'dropdown';
    placeholder?: string;
    clearable?: boolean;
    locale?: string;
    open?: boolean;
    disabled?: boolean;
    label?: string;
    name?: string;
    onChange?: (event: Event) => void;
    onKinetixChange?: (event: CustomEvent<KinetixCalendarChangeDetail>) => void;
    onKinetixOpen?: (event: CustomEvent) => void;
    onKinetixClose?: (event: CustomEvent) => void;
  } & React.RefAttributes<KinetixDatePickerElement>
>;

export declare const KinetixCommand: React.ForwardRefExoticComponent<
  BaseProps<KinetixCommandElement> & {
    open?: boolean;
    defaultOpen?: boolean;
    dialog?: boolean;
    placeholder?: string;
    empty?: string;
    title?: string;
    onKinetixSelect?: (event: CustomEvent<KinetixSelectDetail>) => void;
    onKinetixOpen?: (event: CustomEvent) => void;
    onKinetixClose?: (event: CustomEvent) => void;
  } & React.RefAttributes<KinetixCommandElement>
>;

export declare const KinetixDialog: React.ForwardRefExoticComponent<
  BaseProps<KinetixDialogElement> & {
    open?: boolean;
    defaultOpen?: boolean;
    alert?: boolean;
    title?: string;
    description?: string;
    noClose?: boolean;
    onKinetixOpen?: (event: CustomEvent) => void;
    onKinetixClose?: (event: CustomEvent<KinetixDialogCloseDetail>) => void;
  } & React.RefAttributes<KinetixDialogElement>
>;

export declare const KinetixDrawer: React.ForwardRefExoticComponent<
  BaseProps<KinetixDrawerElement> & {
    open?: boolean;
    defaultOpen?: boolean;
    side?: 'right' | 'bottom';
    title?: string;
    onKinetixOpen?: (event: CustomEvent) => void;
    onKinetixClose?: (event: CustomEvent) => void;
  } & React.RefAttributes<KinetixDrawerElement>
>;

export declare const KinetixPopover: React.ForwardRefExoticComponent<
  BaseProps<KinetixPopoverElement> & {
    open?: boolean;
    defaultOpen?: boolean;
    disabled?: boolean;
    align?: KinetixAlign;
    title?: string;
    description?: string;
    label?: string;
    onKinetixOpen?: (event: CustomEvent) => void;
    onKinetixClose?: (event: CustomEvent) => void;
  } & React.RefAttributes<KinetixPopoverElement>
>;

export declare const KinetixTooltip: React.ForwardRefExoticComponent<
  BaseProps<KinetixTooltipElement> & {
    text?: string;
    label?: string;
  } & React.RefAttributes<KinetixTooltipElement>
>;

export declare const KinetixHoverCard: React.ForwardRefExoticComponent<
  BaseProps<KinetixHoverCardElement> & {
    open?: boolean;
    disabled?: boolean;
    align?: KinetixAlign;
    openDelay?: number;
    closeDelay?: number;
    label?: string;
    onKinetixOpen?: (event: CustomEvent) => void;
    onKinetixClose?: (event: CustomEvent) => void;
  } & React.RefAttributes<KinetixHoverCardElement>
>;

export declare const KinetixDropdownMenu: React.ForwardRefExoticComponent<
  BaseProps<KinetixDropdownMenuElement> & {
    open?: boolean;
    disabled?: boolean;
    align?: KinetixAlign;
    label?: string;
    onKinetixSelect?: (event: CustomEvent<KinetixSelectDetail>) => void;
    onKinetixOpen?: (event: CustomEvent) => void;
    onKinetixClose?: (event: CustomEvent) => void;
  } & React.RefAttributes<KinetixDropdownMenuElement>
>;

export declare const KinetixContextMenu: React.ForwardRefExoticComponent<
  BaseProps<KinetixContextMenuElement> & {
    open?: boolean;
    disabled?: boolean;
    label?: string;
    onKinetixSelect?: (event: CustomEvent<KinetixSelectDetail>) => void;
    onKinetixOpen?: (event: CustomEvent) => void;
    onKinetixClose?: (event: CustomEvent) => void;
  } & React.RefAttributes<KinetixContextMenuElement>
>;

export declare const KinetixTabs: React.ForwardRefExoticComponent<
  BaseProps<KinetixTabsElement> & {
    selected?: number;
    label?: string;
    onChange?: (event: CustomEvent<KinetixTabsChangeDetail>) => void;
  } & React.RefAttributes<KinetixTabsElement>
>;

export declare const KinetixAccordion: React.ForwardRefExoticComponent<
  BaseProps<KinetixAccordionElement> & {
    type?: 'single' | 'multiple';
    collapsible?: boolean;
    onKinetixChange?: (event: CustomEvent<KinetixAccordionChangeDetail>) => void;
  } & React.RefAttributes<KinetixAccordionElement>
>;

export declare const KinetixCollapsible: React.ForwardRefExoticComponent<
  BaseProps<KinetixCollapsibleElement> & {
    open?: boolean;
    defaultOpen?: boolean;
    disabled?: boolean;
    label?: string;
    onKinetixChange?: (event: CustomEvent<KinetixCollapsibleDetail>) => void;
  } & React.RefAttributes<KinetixCollapsibleElement>
>;

export declare const KinetixPagination: React.ForwardRefExoticComponent<
  BaseProps<KinetixPaginationElement> & {
    total?: number;
    page?: number;
    siblings?: number;
    compact?: boolean;
    disabled?: boolean;
    label?: string;
    onChange?: (event: Event) => void;
    onKinetixChange?: (event: CustomEvent<KinetixPaginationDetail>) => void;
  } & React.RefAttributes<KinetixPaginationElement>
>;

export declare const KinetixMenubar: React.ForwardRefExoticComponent<
  BaseProps<KinetixMenubarElement> & {
    disabled?: boolean;
    label?: string;
    onKinetixSelect?: (event: CustomEvent<KinetixSelectDetail>) => void;
  } & React.RefAttributes<KinetixMenubarElement>
>;

export declare const KinetixNavigationMenu: React.ForwardRefExoticComponent<
  BaseProps<KinetixNavigationMenuElement> & {
    label?: string;
    openDelay?: number;
    closeDelay?: number;
    onKinetixNavigate?: (event: CustomEvent<KinetixNavigationDetail>) => void;
    onKinetixOpen?: (event: CustomEvent) => void;
    onKinetixClose?: (event: CustomEvent) => void;
  } & React.RefAttributes<KinetixNavigationMenuElement>
>;

export declare const KinetixResizable: React.ForwardRefExoticComponent<
  BaseProps<KinetixResizableElement> & {
    orientation?: 'horizontal' | 'vertical';
    handle?: boolean;
    disabled?: boolean;
    label?: string;
    onKinetixResize?: (event: CustomEvent<KinetixResizableDetail>) => void;
  } & React.RefAttributes<KinetixResizableElement>
>;

export declare const KinetixSidebar: React.ForwardRefExoticComponent<
  BaseProps<KinetixSidebarElement> & {
    open?: boolean;
    defaultOpen?: boolean;
    collapsible?: 'icon' | 'offcanvas' | 'none';
    side?: 'left' | 'right';
    variant?: 'sidebar' | 'floating' | 'inset';
    value?: string;
    mobileBreakpoint?: number;
    label?: string;
    onChange?: (event: Event) => void;
    onKinetixSelect?: (event: CustomEvent<KinetixSidebarSelectDetail>) => void;
    onKinetixToggle?: (event: CustomEvent<KinetixSidebarToggleDetail>) => void;
  } & React.RefAttributes<KinetixSidebarElement>
>;

export declare const KinetixDataTable: React.ForwardRefExoticComponent<
  BaseProps<KinetixDataTableElement> & {
    searchable?: boolean;
    selectable?: boolean;
    pageSize?: number;
    placeholder?: string;
    empty?: string;
    label?: string;
    columns?: KinetixDataTableColumn[];
    data?: Record<string, unknown>[];
    onKinetixSort?: (event: CustomEvent<KinetixDataTableSortDetail>) => void;
    onKinetixSelect?: (event: CustomEvent<KinetixDataTableSelectDetail>) => void;
    onKinetixPage?: (event: CustomEvent<KinetixDataTablePageDetail>) => void;
  } & React.RefAttributes<KinetixDataTableElement>
>;

export declare const KinetixProgress: React.ForwardRefExoticComponent<
  BaseProps<KinetixProgressElement> & {
    value?: number;
    demo?: boolean;
    label?: string;
    doneLabel?: string;
    onKinetixDone?: (event: CustomEvent) => void;
  } & React.RefAttributes<KinetixProgressElement>
>;

export declare const KinetixSpinner: React.ForwardRefExoticComponent<
  BaseProps<KinetixSpinnerElement> & {
    size?: KinetixSize;
    variant?: 'ring' | 'orbit' | 'bars';
    paused?: boolean;
    done?: boolean;
    label?: string;
    onKinetixDone?: (event: CustomEvent) => void;
  } & React.RefAttributes<KinetixSpinnerElement>
>;

export declare const KinetixToast: React.ForwardRefExoticComponent<
  BaseProps<KinetixToastElement> & {
    position?: KinetixToastPosition;
    max?: number;
    duration?: number;
    message?: string;
    onKinetixAction?: (event: CustomEvent<KinetixToastActionDetail>) => void;
  } & React.RefAttributes<KinetixToastElement>
>;

export declare const KinetixBadge: React.ForwardRefExoticComponent<
  BaseProps<KinetixBadgeElement> & {
    status?: KinetixBadgeStatus;
    pulse?: boolean;
    onKinetixStatus?: (event: CustomEvent<KinetixBadgeStatusDetail>) => void;
  } & React.RefAttributes<KinetixBadgeElement>
>;

export declare const KinetixCarousel: React.ForwardRefExoticComponent<
  BaseProps<KinetixCarouselElement> & {
    index?: number;
    loop?: boolean;
    orientation?: 'horizontal' | 'vertical';
    dots?: boolean;
    label?: string;
    onChange?: (event: Event) => void;
    onKinetixChange?: (event: CustomEvent<KinetixCarouselDetail>) => void;
  } & React.RefAttributes<KinetixCarouselElement>
>;

export declare const KinetixGauge: React.ForwardRefExoticComponent<
  BaseProps<KinetixGaugeElement> & {
    value?: number;
    min?: number;
    max?: number;
    warn?: number;
    crit?: number;
    unit?: string;
    label?: string;
    onKinetixThreshold?: (event: CustomEvent<KinetixGaugeThresholdDetail>) => void;
    onKinetixPing?: (event: CustomEvent<{ value: number }>) => void;
  } & React.RefAttributes<KinetixGaugeElement>
>;

export declare const KinetixTerminal: React.ForwardRefExoticComponent<
  BaseProps<KinetixTerminalElement> & {
    title?: string;
    prompt?: string;
    onKinetixCopy?: (event: CustomEvent<KinetixTerminalCopyDetail>) => void;
  } & React.RefAttributes<KinetixTerminalElement>
>;

export declare const KinetixRobot: React.ForwardRefExoticComponent<
  BaseProps<KinetixRobotElement> & {
    state?: KinetixRobotState;
    shell?: KinetixRobotShell;
    paused?: boolean;
    draggable?: boolean;
    onRobotPulse?: (event: CustomEvent) => void;
    onRobotState?: (event: CustomEvent<{ state: KinetixRobotState }>) => void;
    onRobotBoot?: (event: CustomEvent) => void;
    onRobotDragStart?: (event: CustomEvent) => void;
    onRobotDragEnd?: (event: CustomEvent<KinetixRobotDragDetail>) => void;
  } & React.RefAttributes<KinetixRobotElement>
>;
