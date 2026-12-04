import { tick } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import ContextMenuSubFixture from '../../fixtures/ContextMenuSubFixture.svelte';
import DropdownMenuSubFixture from '../../fixtures/DropdownMenuSubFixture.svelte';

async function flush() {
    await tick();
    await tick();
    await new Promise((r) => setTimeout(r, 30));
}

async function settleAnimations() {
    await Promise.all(
        document.getAnimations().map((animation) => animation.finished.catch(() => {}))
    );
}

async function hover(testId: string) {
    await page.getByTestId(testId).hover();
    await new Promise((resolve) => setTimeout(resolve, 150));
    await flush();
    await settleAnimations();
}

async function openDropdown() {
    await page.getByTestId('dd-trigger').click();
    await flush();
    await settleAnimations();
}

async function openContext() {
    const trigger = document.querySelector('[data-testid="ctx-sub-trigger"]') as HTMLElement;
    trigger.dispatchEvent(
        new MouseEvent('contextmenu', {
            bubbles: true,
            cancelable: true,
            button: 2,
            clientX: 80,
            clientY: 80
        })
    );
    await flush();
    await settleAnimations();
}

describe('DropdownMenu submenu cone', () => {
    it('opens Share → Social → Twitter as a cascade', async () => {
        render(DropdownMenuSubFixture, {});
        await flush();
        await openDropdown();

        await expect.element(page.getByTestId('dd-share')).toBeInTheDocument();
        await expect.element(page.getByTestId('dd-social')).not.toBeInTheDocument();
        await expect.element(page.getByTestId('dd-twitter')).not.toBeInTheDocument();

        await hover('dd-share');
        await expect.element(page.getByTestId('dd-social')).toBeInTheDocument();
        await expect.element(page.getByTestId('dd-email')).toBeInTheDocument();

        await hover('dd-social');
        await expect.element(page.getByTestId('dd-twitter')).toBeInTheDocument();
    });

    it('closes an open sibling submenu before opening another', async () => {
        render(DropdownMenuSubFixture, {});
        await flush();
        await openDropdown();
        await hover('dd-share');
        await expect.element(page.getByTestId('dd-social')).toBeInTheDocument();

        await hover('dd-more');
        await expect.element(page.getByTestId('dd-social')).not.toBeInTheDocument();
        await expect.element(page.getByTestId('dd-more-item')).toBeInTheDocument();
    });

    it('Escape peels one level at a time from the tip of the cone', async () => {
        render(DropdownMenuSubFixture, {});
        await flush();
        await openDropdown();
        await hover('dd-share');
        await hover('dd-social');
        await expect.element(page.getByTestId('dd-twitter')).toBeInTheDocument();

        // Re-hover after each peel so hoverable parents stay open while we assert
        // the cone shrinks from the tip inward.
        await userEvent.keyboard('{Escape}');
        await flush();
        await expect.element(page.getByTestId('dd-twitter')).not.toBeInTheDocument();
        await hover('dd-share');
        await expect.element(page.getByTestId('dd-social')).toBeInTheDocument();

        await userEvent.keyboard('{Escape}');
        await flush();
        await expect.element(page.getByTestId('dd-social')).not.toBeInTheDocument();
        await expect.element(page.getByTestId('dd-share')).toBeInTheDocument();

        await userEvent.keyboard('{Escape}');
        await flush();
        await expect.element(page.getByTestId('dd-share')).not.toBeInTheDocument();
    });

    it('closes when the pointer moves to another item while a submenu item has focus', async () => {
        render(DropdownMenuSubFixture, {});
        await flush();
        await openDropdown();
        await hover('dd-share');
        await expect.element(page.getByTestId('dd-social')).toBeInTheDocument();

        const social = page.getByTestId('dd-social').element().closest('button') as HTMLElement;
        social.focus();
        await hover('dd-root-item');

        await expect.element(page.getByTestId('dd-social')).not.toBeInTheDocument();
    });

    it('closes at once when the pointer heads away from the submenu', async () => {
        render(DropdownMenuSubFixture, {});
        await flush();
        await openDropdown();
        await hover('dd-share');
        await expect.element(page.getByTestId('dd-social')).toBeInTheDocument();

        const trigger = page.getByTestId('dd-share').element().closest('button') as HTMLElement;
        const more = page.getByTestId('dd-more').element().closest('button') as HTMLElement;
        const triggerBounds = trigger.getBoundingClientRect();
        const moreBounds = more.getBoundingClientRect();
        const x = triggerBounds.left + 10;
        trigger.dispatchEvent(
            new PointerEvent('pointerleave', {
                pointerType: 'mouse',
                clientX: x,
                clientY: triggerBounds.bottom
            })
        );
        more.dispatchEvent(
            new PointerEvent('pointermove', {
                bubbles: true,
                pointerType: 'mouse',
                clientX: x,
                clientY: moreBounds.top + moreBounds.height / 2
            })
        );
        await new Promise((r) => setTimeout(r, 30));
        await flush();

        expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('keeps the submenu open briefly while crossing toward it', async () => {
        render(DropdownMenuSubFixture, {});
        await flush();
        await openDropdown();
        await hover('dd-share');
        await expect.element(page.getByTestId('dd-social')).toBeInTheDocument();

        const trigger = page.getByTestId('dd-share').element().closest('button') as HTMLElement;
        const more = page.getByTestId('dd-more').element().closest('button') as HTMLElement;
        const triggerBounds = trigger.getBoundingClientRect();
        const moreBounds = more.getBoundingClientRect();
        trigger.dispatchEvent(
            new PointerEvent('pointerleave', {
                pointerType: 'mouse',
                clientX: triggerBounds.right - 20,
                clientY: triggerBounds.bottom
            })
        );
        more.dispatchEvent(
            new PointerEvent('pointermove', {
                bubbles: true,
                pointerType: 'mouse',
                clientX: triggerBounds.right - 5,
                clientY: moreBounds.top + 3
            })
        );

        await new Promise((resolve) => setTimeout(resolve, 200));
        await flush();
        await expect.element(page.getByTestId('dd-social')).toBeInTheDocument();

        await new Promise((resolve) => setTimeout(resolve, 400));
        await flush();
        await expect.element(page.getByTestId('dd-social')).not.toBeInTheDocument();
    });

    it('closes immediately when moving to another dropdown item', async () => {
        render(DropdownMenuSubFixture, {});
        await flush();
        await openDropdown();
        await hover('dd-share');

        await hover('dd-root-item');
        await expect.element(page.getByTestId('dd-social')).not.toBeInTheDocument();
    });

    it('activates a leaf deep in the cone', async () => {
        const onTwitter = vi.fn();
        render(DropdownMenuSubFixture, { onTwitter });
        await flush();
        await openDropdown();
        await hover('dd-share');
        await hover('dd-social');

        const twitter = page.getByTestId('dd-twitter').element();
        (twitter.closest('button') as HTMLButtonElement).click();
        await flush();
        expect(onTwitter).toHaveBeenCalledTimes(1);
        await expect.element(page.getByTestId('dd-share')).not.toBeInTheDocument();
    });
});

describe('ContextMenu submenu cone', () => {
    it('opens More → Move → Trash as a cascade', async () => {
        render(ContextMenuSubFixture, {});
        await flush();
        await openContext();

        await expect.element(page.getByTestId('ctx-more')).toBeInTheDocument();
        await hover('ctx-more');
        await expect.element(page.getByTestId('ctx-move')).toBeInTheDocument();
        await hover('ctx-move');
        await expect.element(page.getByTestId('ctx-trash')).toBeInTheDocument();
    });

    it('Escape peels one context-submenu level at a time', async () => {
        render(ContextMenuSubFixture, {});
        await flush();
        await openContext();
        await hover('ctx-more');
        await hover('ctx-move');
        await expect.element(page.getByTestId('ctx-trash')).toBeInTheDocument();

        await userEvent.keyboard('{Escape}');
        await flush();
        await expect.element(page.getByTestId('ctx-trash')).not.toBeInTheDocument();
        await expect.element(page.getByTestId('ctx-move')).toBeInTheDocument();

        await userEvent.keyboard('{Escape}');
        await flush();
        await expect.element(page.getByTestId('ctx-move')).not.toBeInTheDocument();
        await expect.element(page.getByTestId('ctx-more')).toBeInTheDocument();
    });
});
