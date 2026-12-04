import OTPField from '@mielui/svelte/components/otp-field/otp-field.svelte';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { queryRequired } from '../../test-utils';
import Form from './otp-field-form.svelte';

function inputOf(container: HTMLElement) {
    return queryRequired<HTMLInputElement>(container, 'input');
}

function cellText(container: HTMLElement) {
    return Array.from(container.querySelectorAll('[data-ui="otp-field-cell"]')).map((cell) => {
        return cell.textContent?.trim() ?? '';
    });
}

function paste(input: HTMLInputElement, text: string) {
    const data = new DataTransfer();

    data.setData('text/plain', text);
    input.dispatchEvent(
        new ClipboardEvent('paste', {
            bubbles: true,
            cancelable: true,
            clipboardData: data
        })
    );
}

describe('OTPField -- value', () => {
    it('reports a string and draws one character per cell', async () => {
        const values: string[] = [];
        const completed: string[] = [];
        const { container } = render(OTPField, {
            'aria-label': 'Code',
            length: 4,
            onValueChange: (value: string) => {
                values.push(value);
            },
            onComplete: (value: string) => {
                completed.push(value);
            }
        });

        await userEvent.click(page.getByRole('textbox', { name: 'Code' }));
        await userEvent.keyboard('12a34');

        await expect.poll(() => cellText(container)).toEqual(['1', '2', '3', '4']);
        expect(values.at(-1)).toBe('1234');
        expect(values).not.toContain('12a');
        expect(completed).toEqual(['1234']);
        expect(inputOf(container).value).toBe('1234');
    });

    it('removes the last character on Backspace', async () => {
        const { container } = render(OTPField, {
            'aria-label': 'Code',
            length: 4,
            value: '123'
        });

        await userEvent.click(page.getByRole('textbox', { name: 'Code' }));
        await userEvent.keyboard('{Backspace}');

        await expect.poll(() => inputOf(container).value).toBe('12');
        expect(cellText(container)).toEqual(['1', '2', '', '']);
    });

    it('cleans a pasted code and ignores text that is not a code', async () => {
        const { container } = render(OTPField, {
            'aria-label': 'Code',
            length: 6
        });
        const input = inputOf(container);

        input.focus();
        paste(input, '123 456');
        await expect.poll(() => input.value).toBe('123456');

        paste(input, 'Your code is 654321');
        await expect.poll(() => input.value).toBe('123456');
    });

    it('runs pasteTransformer before the pattern check', async () => {
        const { container } = render(OTPField, {
            'aria-label': 'Code',
            length: 4,
            pattern: 'alphanumeric',
            pasteTransformer: (text: string) => text.replace('code:', '').toUpperCase()
        });
        const input = inputOf(container);

        input.focus();
        paste(input, 'code:ab12');

        await expect.poll(() => input.value).toBe('AB12');
    });

    it('keeps every valid character when transformed paste text still holds separators', async () => {
        const onComplete = vi.fn();
        const { container } = render(OTPField, {
            'aria-label': 'Code',
            pasteTransformer: (text: string) => text.trim(),
            onComplete
        });
        const input = inputOf(container);

        input.focus();
        paste(input, ' 123 456 ');

        await expect.poll(() => input.value).toBe('123456');
        expect(onComplete).toHaveBeenCalledWith('123456');
    });
});

describe('OTPField -- forms', () => {
    it('submits the code under its name only once it is complete', async () => {
        const submitted: (FormDataEntryValue | null)[] = [];
        const { container } = render(Form, {
            onsubmit: (code: FormDataEntryValue | null) => {
                submitted.push(code);
            }
        });

        await userEvent.click(page.getByRole('textbox', { name: 'Code' }));
        await userEvent.keyboard('12');
        await userEvent.click(page.getByRole('button', { name: 'Verify' }));
        expect(submitted).toEqual([]);
        expect(inputOf(container).validity.valid).toBe(false);

        await userEvent.click(page.getByRole('textbox', { name: 'Code' }));
        await userEvent.keyboard('34');
        await userEvent.click(page.getByRole('button', { name: 'Verify' }));
        await expect.poll(() => submitted).toEqual(['1234']);
    });

    it('clears the code on form reset', async () => {
        const { container } = render(Form, {
            onsubmit: () => {}
        });

        await userEvent.click(page.getByRole('textbox', { name: 'Code' }));
        await userEvent.keyboard('1234');
        await userEvent.click(page.getByRole('button', { name: 'Reset' }));

        await expect.poll(() => inputOf(container).value).toBe('');
        expect(cellText(container)).toEqual(['', '', '', '']);
    });
});
