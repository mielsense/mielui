import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { day, flush, focusedDay, press } from '../../calendar-test-utils';
import CalendarFixture from '../../fixtures/CalendarFixture.svelte';

describe('Calendar -- value', () => {
    it('selects an ISO date string and clears it on a second press', async () => {
        const onValueChange = vi.fn();
        render(CalendarFixture, {
            onValueChange
        });
        await flush();

        await userEvent.click(day('2026-09-17'));
        await flush();

        expect(onValueChange).toHaveBeenLastCalledWith('2026-09-17');
        await expect.element(page.getByTestId('value')).toHaveTextContent('"2026-09-17"');
        expect(day('2026-09-17')).toHaveAttribute('data-selected');
        expect(day('2026-09-17')).toHaveAttribute('aria-selected', 'true');

        await userEvent.click(day('2026-09-17'));
        await flush();

        expect(onValueChange).toHaveBeenLastCalledWith(null);
        await expect.element(page.getByTestId('value')).toHaveTextContent('null');
    });
});

describe('Calendar -- keyboard grid navigation', () => {
    it('moves focus with arrows, Home, End, PageUp and PageDown, and selects with Enter', async () => {
        const onValueChange = vi.fn();
        render(CalendarFixture, {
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

        await press('{ArrowLeft}');
        expect(focusedDay()).toBe('2026-09-24');

        await press('{ArrowUp}');
        expect(focusedDay()).toBe('2026-09-17');

        await press('{Home}');
        expect(focusedDay()).toBe('2026-09-13');

        await press('{End}');
        expect(focusedDay()).toBe('2026-09-19');

        await press('{PageDown}');
        expect(focusedDay()).toBe('2026-10-19');
        await expect.element(page.getByRole('heading', { name: 'October 2026' })).toBeVisible();

        await press('{PageUp}');
        expect(focusedDay()).toBe('2026-09-19');

        await press('{Enter}');
        expect(onValueChange).toHaveBeenLastCalledWith('2026-09-19');
    });

    it('keeps one tab stop on the grid', async () => {
        render(CalendarFixture, {});
        await flush();

        const focusable = document.querySelectorAll('td[data-value][tabindex="0"]');

        expect(focusable).toHaveLength(1);
        expect(focusable[0]).toHaveAttribute('data-value', '2026-09-10');
    });
});

describe('Calendar -- form submission', () => {
    it('submits the selected ISO date through a named input', async () => {
        const onsubmit = vi.fn<(data: FormData) => void>();
        render(CalendarFixture, {
            onsubmit
        });
        await flush();

        await userEvent.click(day('2026-09-17'));
        await flush();
        await userEvent.click(page.getByRole('button', { name: 'Submit' }));
        await flush();

        expect(onsubmit).toHaveBeenCalledOnce();
        expect(onsubmit.mock.calls[0]?.[0].get('date')).toBe('2026-09-17');
    });
});
