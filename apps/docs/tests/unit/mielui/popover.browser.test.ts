import { tick } from 'svelte';
import { describe, expect, it, onTestFinished } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import PopoverFixture from '../../fixtures/PopoverFixture.svelte';
import { pageScrollLocked, queryRequired } from '../../test-utils';

async function flush() {
    await tick();
    await tick();
    await new Promise((r) => setTimeout(r, 20));
}

async function openViaTrigger() {
    await page.getByTestId('popover-trigger-label').click();
    await flush();
}

function isInertTree(element: HTMLElement | null) {
    let current = element;
    while (current) {
        if (current.inert) {
            return true;
        }
        current = current.parentElement;
    }
    return false;
}

describe('Popover -- mount and unmount', () => {
    it('does not render content when open=false', async () => {
        render(PopoverFixture, { open: false });
        await flush();
        await expect.element(page.getByText('Popover Title')).not.toBeInTheDocument();
    });

    it('renders content when open=true on mount', async () => {
        render(PopoverFixture, { open: true });
        await flush();
        await expect.element(page.getByText('Popover Title')).toBeInTheDocument();
        await expect.element(page.getByText('Popover body content')).toBeInTheDocument();
    });

    it('opens when the trigger is clicked', async () => {
        render(PopoverFixture, { open: false });
        await flush();

        await page.getByTestId('popover-trigger-label').click();
        await flush();
        await expect.element(page.getByText('Popover Title')).toBeInTheDocument();
    });
});

describe('Popover -- close paths', () => {
    it('locks scrolling while open and restores it after closing', async () => {
        render(PopoverFixture, { open: false });
        await flush();
        await openViaTrigger();
        await expect.poll(pageScrollLocked).toBe(true);

        await userEvent.keyboard('{Escape}');
        await expect.poll(pageScrollLocked).toBe(false);
    });

    it('restores the page lock when closed from its trigger', async () => {
        render(PopoverFixture, { open: false });
        await flush();
        await openViaTrigger();
        await expect.poll(pageScrollLocked).toBe(true);

        await page.getByTestId('popover-trigger-label').click();
        await expect.poll(pageScrollLocked).toBe(false);
    });

    it('closes on Escape', async () => {
        render(PopoverFixture, { open: false });
        await flush();
        await openViaTrigger();
        await expect.element(page.getByText('Popover Title')).toBeInTheDocument();

        await userEvent.keyboard('{Escape}');
        await flush();
        await expect.element(page.getByText('Popover Title')).not.toBeInTheDocument();
    });

    it('closes on click outside (click on body)', async () => {
        render(PopoverFixture, { open: false });
        await flush();
        await openViaTrigger();
        await expect.element(page.getByText('Popover Title')).toBeInTheDocument();

        await userEvent.click(document.documentElement, {
            position: {
                x: 10,
                y: window.innerHeight - 20
            }
        });
        await flush();
        await expect.element(page.getByText('Popover Title')).not.toBeInTheDocument();
    });

    it('does not close when clicking inside content', async () => {
        render(PopoverFixture, { open: false });
        await flush();
        await openViaTrigger();
        await expect.element(page.getByText('Popover Title')).toBeInTheDocument();

        await page.getByTestId('inside-popover').click();
        await flush();
        await expect.element(page.getByText('Popover Title')).toBeInTheDocument();
    });
});

describe('Popover -- inert, focus, and nested scroll', () => {
    it('inerts outside document content while keeping the trigger active', async () => {
        render(PopoverFixture, { open: false });
        await flush();

        const outside = document.createElement('a');
        outside.href = '#outside';
        outside.textContent = 'Outside';
        document.body.append(outside);

        await openViaTrigger();

        const trigger = document.querySelector(
            '[data-testid="popover-trigger-label"]'
        ) as HTMLElement;
        expect(outside.inert).toBe(true);
        expect(isInertTree(trigger)).toBe(false);
        expect(isInertTree(document.querySelector('[data-ui="popover-content"]'))).toBe(false);

        outside.remove();
    });

    it('traps focus inside the panel', async () => {
        render(PopoverFixture, { open: false });
        await flush();
        await openViaTrigger();
        await new Promise((r) => setTimeout(r, 50));

        const panel = document.querySelector('[data-ui="popover-content"]') as HTMLElement;
        expect(panel.contains(document.activeElement)).toBe(true);

        const inside = document.querySelector('[data-testid="inside-popover"]') as HTMLElement;
        inside.focus();
        await userEvent.keyboard('{Tab}');
        await flush();
        expect(panel.contains(document.activeElement)).toBe(true);
    });
});

describe('Popover -- positioning is applied', () => {
    it.each(['top', 'bottom', 'left', 'right'] as const)(
        'places the panel on the %s side of its trigger',
        async (placement) => {
            const room = {
                top: 'padding-top',
                bottom: 'padding-bottom',
                left: 'padding-left',
                right: 'padding-right'
            }[placement];
            document.body.style.setProperty(room, '320px');
            onTestFinished(() => {
                document.body.style.removeProperty(room);
            });
            render(PopoverFixture, { open: false, placement });
            await flush();
            await openViaTrigger();

            const content = queryRequired(document, '[data-ui="popover-content"]');
            const trigger = queryRequired(document, '[data-testid="popover-trigger-label"]');
            const panel = content.getBoundingClientRect();
            const anchor = trigger.getBoundingClientRect();
            const sides = {
                top: panel.bottom <= anchor.top,
                bottom: panel.top >= anchor.bottom,
                left: panel.right <= anchor.left,
                right: panel.left >= anchor.right
            };

            await expect.poll(() => content.getAttribute('data-side')).toBe(placement);
            expect(sides[placement]).toBe(true);
        }
    );
});

describe('Popover -- hover behavior (hoverable=true)', () => {
    it('opens after pointer hover when hoverable=true', async () => {
        render(PopoverFixture, {
            open: false,
            hoverable: true,
            delay: 0,
            closeDelay: 50
        });
        await flush();

        const triggerLabel = document.querySelector(
            '[data-testid="popover-trigger-label"]'
        ) as HTMLElement;
        const triggerButton = triggerLabel.closest('button') as HTMLElement;
        expect(triggerButton).toBeInTheDocument();

        await userEvent.hover(triggerButton);
        await flush();
        await new Promise((r) => setTimeout(r, 100));
        await expect.element(page.getByText('Popover Title')).toBeInTheDocument();
    });
});

function wait(ms: number) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

describe('Popover -- reopening while it closes', () => {
    it('reuses the closing panel and finishes open', async () => {
        const root = document.documentElement.style;
        const screen = render(PopoverFixture, { open: true });
        await wait(400);
        root.setProperty('--motion-duration-panel-in', '600ms');
        root.setProperty('--motion-duration-panel-out', '600ms');
        try {
            await screen.rerender({ open: false });
            const closing = queryRequired(document, '[data-ui="popover-content"]');
            await expect.poll(() => closing.hasAttribute('data-ending-style')).toBe(true);

            await screen.rerender({ open: true });

            expect(document.querySelector('[data-ui="popover-content"]')).toBe(closing);
            await expect
                .poll(() => Number(getComputedStyle(closing).opacity), { timeout: 3000 })
                .toBe(1);
            expect(closing.hasAttribute('data-open')).toBe(true);
        } finally {
            root.removeProperty('--motion-duration-panel-in');
            root.removeProperty('--motion-duration-panel-out');
        }
    });
});
