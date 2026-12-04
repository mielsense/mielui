import type { DefaultProps, WithElement } from '@mielui/svelte/utils';
import type { ChangeDetails } from '@ui-sdk/core';
import type {
    CalendarOptions,
    CalendarValue,
    CalendarValueChangeReason,
    ISOMonth
} from '@ui-sdk/core/calendar';
import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';

export type CalendarProps = WithElement<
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
            | 'deselectable'
            | 'onFocusedChange'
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
            value?: CalendarValue<'single'>;
            /** The date it starts with, when `value` is not bound. */
            defaultValue?: CalendarValue<'single'>;
            /** Called with the new date, or `null`, and why it changed. */
            onValueChange?: (
                value: CalendarValue<'single'>,
                details: ChangeDetails<CalendarValueChangeReason>
            ) => void;
            /** The first month shown, like `"2026-10"`. Bind it to control it. */
            month?: ISOMonth;
            /** Replaces the default header and months. */
            children?: Snippet;
        },
    HTMLDivElement
>;

export type CalendarMonthProps = Omit<DefaultProps, 'children'> & {
    /** Which of the months shown it is, from 0. */
    offset?: number;
    /** Shows the month name above the grid, for layouts with several months. */
    showHeading?: boolean;
    /** Custom content for each day, from its ISO date. */
    day?: Snippet<[date: string]>;
};

export { default as Root } from './calendar.svelte';
export { default as Day } from './calendar-day.svelte';
export { default as Grid } from './calendar-grid.svelte';
export { default as Header } from './calendar-header.svelte';
export { default as Heading } from './calendar-heading.svelte';
export { default as Month } from './calendar-month.svelte';
export { default as MonthSelect } from './calendar-month-select.svelte';
export { default as NextButton } from './calendar-next-button.svelte';
export { default as PrevButton } from './calendar-prev-button.svelte';
export { default as Weekday } from './calendar-weekday.svelte';
export { default as Weekdays } from './calendar-weekdays.svelte';
export { default as Weeks } from './calendar-weeks.svelte';
export { default as YearSelect } from './calendar-year-select.svelte';
