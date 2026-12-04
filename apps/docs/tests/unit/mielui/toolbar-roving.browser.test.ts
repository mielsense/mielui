import { tick } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import AttachmentFixture from '../../fixtures/AttachmentFixture.svelte';
import ComposerToolbarFixture from '../../fixtures/ComposerToolbarFixture.svelte';
import ToolbarGroupFixture from '../../fixtures/ToolbarGroupFixture.svelte';
import { queryRequired } from '../../test-utils';

function activeName() {
    const active = document.activeElement;

    return active?.getAttribute('aria-label') ?? active?.textContent?.trim();
}

describe('Toolbar roving focus inside a composer', () => {
    it('moves across every toolbar part with arrows, Home and End from one Tab stop', async () => {
        render(ComposerToolbarFixture);
        await tick();

        page.getByRole('textbox', { name: 'Prompt' }).element().focus();
        await userEvent.keyboard('{Tab}');
        expect(activeName()).toBe('Add attachments');

        await userEvent.keyboard('{ArrowRight}');
        expect(activeName()).toBe('Model');

        await userEvent.keyboard('{ArrowRight}');
        expect(activeName()).toBe('Mode');

        await userEvent.keyboard('{ArrowRight}');
        expect(activeName()).toBe('Send');

        await userEvent.keyboard('{ArrowLeft}');
        expect(activeName()).toBe('Mode');

        await userEvent.keyboard('{Home}');
        expect(activeName()).toBe('Add attachments');

        await userEvent.keyboard('{End}');
        expect(activeName()).toBe('Send');

        await userEvent.keyboard('{Tab}');
        expect(activeName()).toBe('After');

        await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
        expect(activeName()).toBe('Send');

        const toolbar = page.getByRole('toolbar', { name: 'Message actions' }).element();
        const stops = Array.from(toolbar.querySelectorAll<HTMLElement>('button')).filter(
            (button) => button.tabIndex === 0 && !button.matches(':disabled')
        );
        expect(stops).toHaveLength(1);
    });

    it('keeps menu and select keys on their triggers', async () => {
        render(ComposerToolbarFixture);
        await tick();

        const mode = page.getByRole('button', { name: 'Mode' });
        mode.element().focus();
        await userEvent.keyboard('{ArrowDown}');
        await expect.element(page.getByRole('menu')).toBeVisible();

        await userEvent.keyboard('{Escape}');
        await expect.element(page.getByRole('menu')).not.toBeInTheDocument();
        expect(activeName()).toBe('Mode');
    });

    it('submits from the toolbar submit button', async () => {
        const onSubmit = vi.fn();
        render(ComposerToolbarFixture, { onSubmit });
        await tick();

        await page.getByRole('button', { name: 'Send' }).click();
        expect(onSubmit).toHaveBeenCalledTimes(1);
    });
});

describe('Attachment.Trigger outside a toolbar', () => {
    it('renders a plain button that opens the file picker', async () => {
        render(AttachmentFixture);
        await tick();

        const trigger = page.getByRole('button', { name: 'Add attachments' });
        await expect.element(trigger).toBeVisible();
        expect(trigger.element().closest('[role="toolbar"]')).toBeNull();
        expect(trigger.element()).not.toHaveAttribute('data-slot', 'toolbar-button');

        const input = queryRequired<HTMLInputElement>(document, 'input[type="file"]');
        const picker = vi.fn((event: Event) => {
            event.preventDefault();
        });
        input.addEventListener('click', picker);

        await trigger.click();
        expect(picker).toHaveBeenCalledTimes(1);
    });
});

describe('Toolbar.Root', () => {
    it('moves across group items, buttons and links without pressing, and presses with Space', async () => {
        const onValueChange = vi.fn();
        render(ToolbarGroupFixture, { onValueChange });
        await tick();

        const left = page.getByRole('button', { name: 'Left' });
        await expect.element(left).toHaveAttribute('aria-pressed', 'true');
        left.element().focus();

        await userEvent.keyboard('{ArrowRight}');
        expect(activeName()).toBe('Center');
        expect(onValueChange).not.toHaveBeenCalled();

        await userEvent.keyboard('{ArrowRight}');
        expect(activeName()).toBe('Clear');

        await userEvent.keyboard('{End}');
        expect(activeName()).toBe('Help');

        await userEvent.keyboard('{ArrowLeft}{ArrowLeft}{ }');
        expect(activeName()).toBe('Center');
        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith('center');
        await expect.element(page.getByTestId('alignment')).toHaveTextContent('center');
        await expect.element(left).toHaveAttribute('aria-pressed', 'false');
    });
});
