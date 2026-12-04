import { tick } from 'svelte';
import { page, userEvent } from 'vitest/browser';
import { queryRequired } from './test-utils';

export async function flush() {
    await tick();
    await tick();
    await new Promise((resolve) => {
        setTimeout(resolve, 40);
    });
}

/** The day cell for an ISO date. */
export function day(value: string) {
    return queryRequired(document, `td[data-value="${value}"]`);
}

/** The ISO date of the focused day cell. */
export function focusedDay() {
    return document.activeElement?.getAttribute('data-value');
}

export async function press(key: string) {
    await userEvent.keyboard(key);
    await flush();
}

export async function openCalendar() {
    await userEvent.click(page.getByRole('button', { name: /^Choose date/ }));
    await flush();
}
