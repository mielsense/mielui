import type { WithElement } from '@mielui/svelte/utils';
import type { ChangeDetails } from '@ui-sdk/core';
import type {
    DatePickerContentProps as DatePickerContentOptions,
    DatePickerOpenChangeReason,
    DatePickerOptions,
    DatePickerValueChangeReason,
    ISOMonth
} from '@ui-sdk/core/date-picker';
import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { DatePickerLabels } from './context';

export type { DatePickerLabels };

export type DatePickerProps = WithElement<
    Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
        Pick<
            DatePickerOptions,
            | 'defaultMonth'
            | 'onMonthChange'
            | 'onOpenChangeComplete'
            | 'min'
            | 'max'
            | 'unavailable'
            | 'disabled'
            | 'readOnly'
            | 'required'
            | 'closeOnSelect'
            | 'months'
            | 'pageBy'
            | 'locale'
            | 'weekStartsOn'
            | 'weekdayFormat'
            | 'monthFormat'
            | 'fixedWeeks'
            | 'showOutsideDays'
            | 'today'
            | 'timeZone'
        > & {
            /** The selected ISO date, like `"2026-10-16"`, or `null`. Bind it to control it. */
            value?: string | null;
            /** The date it starts with, and goes back to when its form resets. */
            defaultValue?: string | null;
            /** Called with the new date, or `null`, and why it changed. */
            onValueChange?: (
                value: string | null,
                details: ChangeDetails<DatePickerValueChangeReason>
            ) => void;
            /** The first month the calendar shows, like `"2026-10"`. Bind it to control it. */
            month?: ISOMonth;
            /** Whether the calendar is open. Bind it to control the state from outside. */
            open?: boolean;
            /** Called when the calendar wants to open or close, and why. */
            onOpenChange?: (
                open: boolean,
                details: ChangeDetails<DatePickerOpenChangeReason>
            ) => void;
            /**
             * Overrides the built-in text and accessible names. Every key is optional and English
             * is the fallback.
             */
            labels?: DatePickerLabels;
            /** Content rendered inside. */
            children?: Snippet;
        },
    HTMLDivElement
>;

export type DatePickerContentProps = WithElement<
    Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
        Pick<
            DatePickerContentOptions,
            'side' | 'align' | 'sideOffset' | 'alignOffset' | 'collisionPadding'
        > & {
            /** Surface treatment. Omit it to inherit `--mielui-surface` from the theme. */
            surface?: 'solid' | 'glass';
            /** Content rendered inside. */
            children?: Snippet;
        },
    HTMLDivElement
>;

export {
    Day,
    Grid,
    Header,
    Heading,
    Month,
    MonthSelect,
    NextButton,
    PrevButton,
    Weekday,
    Weekdays,
    Weeks,
    YearSelect
} from '../calendar';
export { default as Root } from './date-picker.svelte';
export { default as Calendar } from './date-picker-calendar.svelte';
export { default as Content } from './date-picker-content.svelte';
export { default as Input } from './date-picker-input.svelte';
export { default as Label } from './date-picker-label.svelte';
export { default as Trigger } from './date-picker-trigger.svelte';
