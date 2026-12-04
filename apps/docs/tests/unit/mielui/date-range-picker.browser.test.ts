import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { day, flush, focusedDay, openCalendar, press } from '../../calendar-test-utils';
import DateRangePickerFixture from '../../fixtures/DateRangePickerFixture.svelte';

const arrival = () => {
    return page.getByRole('textbox', { name: 'Arrival' });
};
const departure = () => {
    return page.getByRole('textbox', { name: 'Departure' });
};

describe('DateRangePicker -- value', () => {
    it('sets a [start, end] tuple from two typed dates', async () => {
        const onValueChange = vi.fn();
        render(DateRangePickerFixture, {
            onValueChange
        });
        await flush();

        await userEvent.type(arrival(), '09/17/2026');
        await press('{Enter}');
        await userEvent.type(departure(), '09/23/2026');
        await press('{Enter}');

        expect(onValueChange).toHaveBeenLastCalledWith(['2026-09-17', '2026-09-23']);
        await expect
            .element(page.getByTestId('value'))
            .toHaveTextContent('["2026-09-17","2026-09-23"]');
    });

    it('picks both ends in the popup and fills each input', async () => {
        const onValueChange = vi.fn();
        render(DateRangePickerFixture, {
            onValueChange
        });
        await flush();

        await openCalendar();
        await userEvent.click(day('2026-09-17'));
        await flush();
        expect(onValueChange).not.toHaveBeenCalled();

        await userEvent.click(day('2026-09-23'));
        await flush();

        expect(onValueChange).toHaveBeenLastCalledWith(['2026-09-17', '2026-09-23']);
        await expect.element(arrival()).toHaveValue('09/17/2026');
        await expect.element(departure()).toHaveValue('09/23/2026');
    });
});

describe('DateRangePicker -- keyboard grid navigation', () => {
    it('moves with arrows, Home, End and pages, and picks both ends with Enter', async () => {
        const onValueChange = vi.fn();
        render(DateRangePickerFixture, {
            onValueChange
        });
        await flush();

        await openCalendar();
        expect(focusedDay()).toBe('2026-09-10');

        await press('{ArrowRight}');
        expect(focusedDay()).toBe('2026-09-11');

        await press('{Enter}');

        await press('{ArrowDown}');
        expect(focusedDay()).toBe('2026-09-18');

        await press('{ArrowLeft}');
        expect(focusedDay()).toBe('2026-09-17');

        await press('{ArrowUp}');
        expect(focusedDay()).toBe('2026-09-10');

        await press('{End}');
        expect(focusedDay()).toBe('2026-09-12');

        await press('{Home}');
        expect(focusedDay()).toBe('2026-09-06');

        await press('{PageDown}');
        expect(focusedDay()).toBe('2026-10-06');

        await press('{PageUp}');
        expect(focusedDay()).toBe('2026-09-06');

        await press('{ArrowDown}');
        await press('{ArrowDown}');
        expect(focusedDay()).toBe('2026-09-20');

        await press('{Enter}');
        expect(onValueChange).toHaveBeenLastCalledWith(['2026-09-11', '2026-09-20']);
    });
});

describe('DateRangePicker -- form submission', () => {
    it('submits each end under its Input name', async () => {
        const onsubmit = vi.fn<(data: FormData) => void>();
        render(DateRangePickerFixture, {
            onsubmit
        });
        await flush();

        await userEvent.type(arrival(), '09/17/2026');
        await press('{Enter}');
        await userEvent.type(departure(), '09/23/2026');
        await press('{Enter}');
        await userEvent.click(page.getByRole('button', { name: 'Submit' }));
        await flush();

        const data = onsubmit.mock.lastCall?.[0];

        expect(data?.get('arrival')).toBe('2026-09-17');
        expect(data?.get('departure')).toBe('2026-09-23');
    });
});
