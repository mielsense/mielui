import type { WithElement } from '@mielui/svelte/utils';
import type { ChangeDetails } from '@ui-sdk/core';
import type {
    CalendarOptions,
    CalendarValue,
    CalendarValueChangeReason,
    ISOMonth
} from '@ui-sdk/core/calendar';
import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { CalendarMonthProps } from '../calendar';

export type RangeCalendarProps = WithElement<
    Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
        Pick<
            CalendarOptions,
            | 'defaultMonth'
            | 'onMonthChange'
            | 'min'
            | 'max'
            | 'unavailable'
            | 'disabled'
            | 'readOnly'
            | 'onFocusedChange'
            | 'onAnchorChange'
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
            value?: CalendarValue<'range'>;
            /** The range it starts with, when `value` is not bound. */
            defaultValue?: CalendarValue<'range'>;
            /** Called once both ends are picked, with the range and why it changed. */
            onValueChange?: (
                value: CalendarValue<'range'>,
                details: ChangeDetails<CalendarValueChangeReason>
            ) => void;
            /** The first month shown, like `"2026-10"`. Bind it to control it. */
            month?: ISOMonth;
            /** Replaces the default header and months. */
            children?: Snippet;
        },
    HTMLDivElement
>;
export type RangeCalendarMonthProps = CalendarMonthProps;

export { default as Grid } from '../calendar/calendar-grid.svelte';
export { default as Header } from '../calendar/calendar-header.svelte';
export { default as Heading } from '../calendar/calendar-heading.svelte';
export { default as Month } from '../calendar/calendar-month.svelte';
export { default as MonthSelect } from '../calendar/calendar-month-select.svelte';
export { default as NextButton } from '../calendar/calendar-next-button.svelte';
export { default as PrevButton } from '../calendar/calendar-prev-button.svelte';
export { default as Weekday } from '../calendar/calendar-weekday.svelte';
export { default as Weekdays } from '../calendar/calendar-weekdays.svelte';
export { default as Weeks } from '../calendar/calendar-weeks.svelte';
export { default as YearSelect } from '../calendar/calendar-year-select.svelte';
export { default as Root } from './range-calendar.svelte';
export { default as Day } from './range-calendar-day.svelte';
