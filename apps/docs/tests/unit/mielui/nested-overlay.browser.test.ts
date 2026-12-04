import { tick } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import NestedOverlayFixture from '../../fixtures/NestedOverlayFixture.svelte';
import { pageScrollLocked } from '../../test-utils';

async function flush() {
    await tick();
    await tick();
    await new Promise((r) => setTimeout(r, 20));
}

afterEach(() => {
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
});

describe('Sibling Dialog + Popover body lock', () => {
    it('keeps body locked when dialog closes while popover stays open', async () => {
        // Controlled open avoids click-outside / full-screen overlay fighting the
        // sibling trigger. This is the nested-lock contract: two independent
        // layers, one shared refcount.
        const view = render(NestedOverlayFixture, { modalOpen: true, popoverOpen: true });
        await flush();

        await expect.element(page.getByText('Sibling dialog')).toBeInTheDocument();
        await expect.element(page.getByTestId('popover-body')).toBeInTheDocument();
        await expect.poll(pageScrollLocked).toBe(true);

        await view.rerender({ modalOpen: false, popoverOpen: true });
        await flush();
        await expect.element(page.getByText('Sibling dialog')).not.toBeInTheDocument();
        await expect.element(page.getByTestId('popover-body')).toBeInTheDocument();
        await expect.poll(pageScrollLocked).toBe(true);
    });

    it('unlocks body only after both layers close', async () => {
        const view = render(NestedOverlayFixture, { modalOpen: true, popoverOpen: true });
        await flush();
        await expect.element(page.getByText('Sibling dialog')).toBeInTheDocument();
        await expect.element(page.getByTestId('popover-body')).toBeInTheDocument();
        await expect.poll(pageScrollLocked).toBe(true);

        await view.rerender({ modalOpen: false, popoverOpen: true });
        await flush();
        await expect.element(page.getByText('Sibling dialog')).not.toBeInTheDocument();
        await expect.element(page.getByTestId('popover-body')).toBeInTheDocument();
        await expect.poll(pageScrollLocked).toBe(true);

        await userEvent.keyboard('{Escape}');
        await flush();
        await expect.element(page.getByTestId('popover-body')).not.toBeInTheDocument();
        await expect.poll(pageScrollLocked).toBe(false);
    });
});
