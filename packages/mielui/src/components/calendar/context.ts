import { createContext } from '@mielui/svelte/utils';
import type { CalendarDayState } from '@ui-sdk/core/calendar';
import type { Component, Snippet } from 'svelte';

export type CalendarContext = {
    readonly Day: Component<{
        value: string;
        children?: Snippet<[CalendarDayState]>;
    }>;
    readonly months: number;
};

const { set: setCalendarContext, get: getCalendarContext } =
    createContext<CalendarContext>('calendar');

export { getCalendarContext, setCalendarContext };
