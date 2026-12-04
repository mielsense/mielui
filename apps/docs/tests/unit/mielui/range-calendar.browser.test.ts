import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { day, flush, focusedDay, press } from '../../calendar-test-utils';
import RangeCalendarFixture from '../../fixtures/RangeCalendarFixture.svelte';

describe('RangeCalendar -- value', () => {
    it('sets a [start, end] tuple once both ends are picked', async () => {
        const onValueChange = vi.fn();
        render(RangeCalendarFixture, {
            onValueChange
        });
        await flush();

        await userEvent.click(day('2026-09-17'));
        await flush();

        expect(onValueChange).not.toHaveBeenCalled();
        await expect.element(page.getByTestId('value')).toHaveTextContent('null');

        await userEvent.click(day('2026-09-23'));
        await flush();

        expect(onValueChange).toHaveBeenLastCalledWith(['2026-09-17', '2026-09-23']);
        await expect
            .element(page.getByTestId('value'))
            .toHaveTextContent('["2026-09-17","2026-09-23"]');
        expect(day('2026-09-17')).toHaveAttribute('data-range-start');
        expect(day('2026-09-20')).toHaveAttribute('data-range-middle');
        expect(day('2026-09-23')).toHaveAttribute('data-range-end');
    });

    it('orders the ends when the second press comes first', async () => {
        const onValueChange = vi.fn();
        render(RangeCalendarFixture, {
            onValueChange
        });
        await flush();

        await userEvent.click(day('2026-09-23'));
        await flush();
        await userEvent.click(day('2026-09-17'));
        await flush();

        expect(onValueChange).toHaveBeenLastCalledWith(['2026-09-17', '2026-09-23']);
    });
});

describe('RangeCalendar -- keyboard grid navigation', () => {
    it('moves with arrows, Home, End, PageUp and PageDown and picks both ends with Enter', async () => {
        const onValueChange = vi.fn();
        render(RangeCalendarFixture, {
            onValueChange
        });
        await flush();

        await userEvent.click(day('2026-09-17'));
        await flush();
        expect(focusedDay()).toBe('2026-09-17');

        await press('{ArrowRight}');
        expect(focusedDay()).toBe('2026-09-18');

        await press('{ArrowDown}');
        expect(focusedDay()).toBe('2026-09-25');

        await press('{ArrowUp}');
        expect(focusedDay()).toBe('2026-09-18');

        await press('{ArrowLeft}');
        expect(focusedDay()).toBe('2026-09-17');

        await press('{Home}');
        expect(focusedDay()).toBe('2026-09-13');

        await press('{End}');
        expect(focusedDay()).toBe('2026-09-19');

        await press('{PageDown}');
        expect(focusedDay()).toBe('2026-10-19');

        await press('{PageUp}');
        expect(focusedDay()).toBe('2026-09-19');

        await press('{Enter}');
        expect(onValueChange).toHaveBeenLastCalledWith(['2026-09-17', '2026-09-19']);
    });
});

describe('RangeCalendar -- form submission', () => {
    it('submits both ends through named inputs', async () => {
        const onsubmit = vi.fn<(data: FormData) => void>();
        render(RangeCalendarFixture, {
            onsubmit
        });
        await flush();

        await userEvent.click(day('2026-09-17'));
        await flush();
        await userEvent.click(day('2026-09-23'));
        await flush();
        await userEvent.click(page.getByRole('button', { name: 'Submit' }));
        await flush();

        const data = onsubmit.mock.calls[0]?.[0];

        expect(data?.get('start')).toBe('2026-09-17');
        expect(data?.get('end')).toBe('2026-09-23');
    });
});
