import type { WithElement } from '@mielui/svelte/utils';
import type { ChangeDetails } from '@ui-sdk/core';
import type {
    DatePickerOpenChangeReason,
    DatePickerOptions,
    DatePickerValueChangeReason,
    ISOMonth
} from '@ui-sdk/core/date-picker';
import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { DatePickerLabels } from '../date-picker/context';

export type DateRangePickerLabels = DatePickerLabels;

export type DateRangePickerProps = WithElement<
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
            | 'minDays'
            | 'maxDays'
            | 'allowUnavailable'
        > & {
            /** The selected `[start, end]` ISO dates, or `null`. Bind it to control it. */
            value?: [string, string] | null;
            /** The range it starts with, and goes back to when its form resets. */
            defaultValue?: [string, string] | null;
            /** Called once both ends are set, with the range and why it changed. */
            onValueChange?: (
                value: [string, string] | null,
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
            labels?: DateRangePickerLabels;
            /** Content rendered inside. */
            children?: Snippet;
        },
    HTMLDivElement
>;

export { default as Content } from '../date-picker/date-picker-content.svelte';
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
} from '../range-calendar';
export { default as Root } from './date-range-picker.svelte';
export { default as Calendar } from './date-range-picker-calendar.svelte';
export { default as Input } from './date-range-picker-input.svelte';
export { default as Label } from './date-range-picker-label.svelte';
export { default as Trigger } from './date-range-picker-trigger.svelte';
