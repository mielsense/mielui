import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { day, flush, focusedDay, openCalendar, press } from '../../calendar-test-utils';
import DatePickerFixture from '../../fixtures/DatePickerFixture.svelte';

function input() {
    return page.getByRole('textbox', { name: 'Publish date' });
}

async function expectClosed() {
    const trigger = page.getByRole('button', { name: /^Choose date/ });

    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect.element(page.getByRole('grid')).not.toBeInTheDocument();
}

describe('DatePicker -- value', () => {
    it('commits a typed date as an ISO string', async () => {
        const onValueChange = vi.fn();
        render(DatePickerFixture, {
            onValueChange
        });
        await flush();

        await expect.element(input()).toHaveAttribute('placeholder', 'mm/dd/yyyy');
        await userEvent.type(input(), '09/17/2026');
        await press('{Enter}');

        expect(onValueChange).toHaveBeenLastCalledWith('2026-09-17');
        await expect.element(page.getByTestId('value')).toHaveTextContent('"2026-09-17"');
    });

    it('picks a date in the popup, sets the ISO string and closes', async () => {
        const onValueChange = vi.fn();
        render(DatePickerFixture, {
            onValueChange
        });
        await flush();

        await openCalendar();
        await userEvent.click(day('2026-09-17'));
        await flush();

        expect(onValueChange).toHaveBeenLastCalledWith('2026-09-17');
        await expect.element(input()).toHaveValue('09/17/2026');
        await expectClosed();
    });

    it('marks text that is not a date invalid with the labels message', async () => {
        render(DatePickerFixture, {});
        await flush();

        await userEvent.type(input(), 'not a date');
        await press('{Enter}');

        const field = input().element() as HTMLInputElement;

        expect(field).toHaveAttribute('aria-invalid', 'true');
        expect(field.validationMessage).toBe('Type a real date.');
    });

    it('drops its invalid message when the label is removed, so a fixed date submits', async () => {
        const screen = render(DatePickerFixture, {});
        await flush();

        await userEvent.type(input(), 'not a date');
        await press('{Enter}');
        await screen.rerender({ invalidLabel: '' });
        await flush();

        const field = input().element() as HTMLInputElement;
        expect(field.validationMessage).not.toBe('Type a real date.');

        await userEvent.clear(input());
        await userEvent.type(input(), '09/17/2026');
        await press('{Enter}');

        await expect.poll(() => field.checkValidity()).toBe(true);
    });
});

describe('DatePicker -- label', () => {
    it('names an input that has its own id', async () => {
        render(DatePickerFixture, { inputId: 'publish-date' });
        await flush();

        await expect.element(input()).toHaveAttribute('id', 'publish-date');
        await userEvent.click(page.getByText('Publish date'));
        await expect.element(input()).toHaveFocus();
    });
});

describe('DatePicker -- keyboard grid navigation', () => {
    it('opens on today, moves with arrows, Home, End and pages, and selects with Enter', async () => {
        const onValueChange = vi.fn();
        render(DatePickerFixture, {
            onValueChange
        });
        await flush();

        await userEvent.click(input());
        await press('{Alt>}{ArrowDown}{/Alt}');
        expect(focusedDay()).toBe('2026-09-10');

        await press('{ArrowRight}');
        expect(focusedDay()).toBe('2026-09-11');

        await press('{ArrowDown}');
        expect(focusedDay()).toBe('2026-09-18');

        await press('{ArrowLeft}');
        expect(focusedDay()).toBe('2026-09-17');

        await press('{ArrowUp}');
        expect(focusedDay()).toBe('2026-09-10');

        await press('{Home}');
        expect(focusedDay()).toBe('2026-09-06');

        await press('{End}');
        expect(focusedDay()).toBe('2026-09-12');

        await press('{PageDown}');
        expect(focusedDay()).toBe('2026-10-12');

        await press('{PageUp}');
        expect(focusedDay()).toBe('2026-09-12');

        await press('{Enter}');
        expect(onValueChange).toHaveBeenLastCalledWith('2026-09-12');
        await expect.element(input()).toHaveValue('09/12/2026');
    });

    it('closes on Escape and returns focus to the trigger', async () => {
        render(DatePickerFixture, {});
        await flush();

        await openCalendar();
        await press('{Escape}');

        await expectClosed();
        expect(document.activeElement).toHaveAttribute('data-ui', 'date-picker-trigger');
    });
});

describe('DatePicker -- form submission', () => {
    it('submits the ISO date under the Input name', async () => {
        const onsubmit = vi.fn<(data: FormData) => void>();
        render(DatePickerFixture, {
            onsubmit
        });
        await flush();

        await userEvent.type(input(), '09/17/2026');
        await press('{Enter}');
        await userEvent.click(page.getByRole('button', { name: 'Submit' }));
        await flush();

        expect(onsubmit).toHaveBeenCalled();
        expect(onsubmit.mock.lastCall?.[0].get('publishDate')).toBe('2026-09-17');
    });

    it('blocks submission while a required date is empty', async () => {
        const onsubmit = vi.fn<(data: FormData) => void>();
        render(DatePickerFixture, {
            required: true,
            onsubmit
        });
        await flush();

        await userEvent.click(page.getByRole('button', { name: 'Submit' }));
        await flush();

        expect(onsubmit).not.toHaveBeenCalled();
    });
});
