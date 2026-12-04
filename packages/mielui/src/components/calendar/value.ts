import type { CalendarValue } from '@ui-sdk/core/calendar';

/** Narrows a calendar value to the single date it holds, or `null`. */
export function toDate(value: CalendarValue): string | null {
    return typeof value === 'string' ? value : null;
}

/** Narrows a calendar value to a complete `[start, end]` range, or `null`. */
export function toRange(value: CalendarValue): [string, string] | null {
    if (!Array.isArray(value)) {
        return null;
    }

    const [start, end] = value;

    return start && end ? [start, end] : null;
}
