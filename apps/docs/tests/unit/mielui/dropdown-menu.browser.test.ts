import { tick } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import DropdownMenuCheckableFixture from '../../fixtures/DropdownMenuCheckableFixture.svelte';
import DropdownMenuFixture from '../../fixtures/DropdownMenuFixture.svelte';
import DropdownMenuUnboundFixture from '../../fixtures/DropdownMenuUnboundFixture.svelte';

/*
 * Browser-runner justified per strategy Sec.7.1: popover-based open/close,
 * click-outside, real keyboard event propagation, focus management.
 */

async function flush() {
    await tick();
    await tick();
    await new Promise((r) => setTimeout(r, 20));
}

async function openMenu() {
    await page.getByTestId('dropdown-trigger').click();
    await flush();
}

describe('DropdownMenu -- open and close', () => {
    it('does not show content initially', async () => {
        render(DropdownMenuFixture, {});
        await flush();
        await expect.element(page.getByTestId('item-1')).not.toBeInTheDocument();
    });

    it('shows content after trigger click', async () => {
        render(DropdownMenuFixture, {});
        await flush();
        await openMenu();
        await expect.element(page.getByTestId('item-1')).toBeInTheDocument();
        await expect.element(page.getByTestId('item-2')).toBeInTheDocument();
        await expect.element(page.getByTestId('item-3')).toBeInTheDocument();
        expect(document.querySelectorAll('[role="menu"] .mielui-item-highlight')).toHaveLength(1);
    });

    it('closes on Escape', async () => {
        render(DropdownMenuFixture, {});
        await flush();
        await openMenu();

        await userEvent.keyboard('{Escape}');
        await flush();
        await expect.element(page.getByTestId('item-1')).not.toBeInTheDocument();
    });

    it('closes on click outside', async () => {
        render(DropdownMenuFixture, {});
        await flush();
        await openMenu();
        await expect.element(page.getByTestId('item-1')).toBeInTheDocument();

        const outside = document.createElement('button');
        outside.textContent = 'outside';
        outside.style.position = 'fixed';
        outside.style.pointerEvents = 'auto';
        outside.style.left = '8px';
        outside.style.top = '8px';
        document.body.append(outside);
        try {
            await userEvent.click(outside);
            await expect.element(page.getByTestId('item-1')).not.toBeInTheDocument();
        } finally {
            outside.remove();
        }
    });

    it('shows the group label', async () => {
        render(DropdownMenuFixture, {});
        await flush();
        await openMenu();
        await expect.element(page.getByText('Group label')).toBeInTheDocument();
    });
});

describe('DropdownMenu -- item activation', () => {
    it('fires the item callback on click', async () => {
        const onItem1 = vi.fn();
        render(DropdownMenuFixture, { onItem1 });
        await flush();
        await openMenu();

        await page.getByTestId('item-1').click();
        await flush();
        expect(onItem1).toHaveBeenCalledTimes(1);
    });

    it('fires different callbacks for different items', async () => {
        const onItem1 = vi.fn();
        const onItem2 = vi.fn();
        const onItem3 = vi.fn();
        render(DropdownMenuFixture, { onItem1, onItem2, onItem3 });
        await flush();
        await openMenu();

        await page.getByTestId('item-2').click();
        await flush();
        expect(onItem2).toHaveBeenCalledTimes(1);
        expect(onItem1).not.toHaveBeenCalled();
        expect(onItem3).not.toHaveBeenCalled();
    });
});

describe('DropdownMenu -- reopening while it closes', () => {
    const root = document.documentElement.style;

    function slowPanel() {
        root.setProperty('--motion-duration-panel-in', '2000ms');
        root.setProperty('--motion-duration-panel-out', '2000ms');
    }

    function restorePanel() {
        root.removeProperty('--motion-duration-panel-in');
        root.removeProperty('--motion-duration-panel-out');
    }

    function wait(ms: number) {
        return new Promise((resolve) => {
            setTimeout(resolve, ms);
        });
    }

    function content() {
        return document.querySelector<HTMLElement>('[data-ui="dropdown-menu-content"]');
    }

    async function clickTrigger() {
        await page.getByTestId('dropdown-trigger').click({ force: true });
    }

    it('reopens on a trigger click during the exit', async () => {
        render(DropdownMenuFixture, {});
        await flush();
        await openMenu();
        await wait(300);
        slowPanel();
        try {
            await clickTrigger();
            await wait(200);
            await clickTrigger();
            await flush();

            await expect
                .element(page.getByRole('button', { name: 'Open menu' }))
                .toHaveAttribute('aria-expanded', 'true');
            expect(content()?.hasAttribute('data-open')).toBe(true);
        } finally {
            restorePanel();
        }
    });
});

describe('DropdownMenu -- checkable items', () => {
    it('shows bound values changed from outside while the menu was closed', async () => {
        render(DropdownMenuCheckableFixture, {});
        await flush();

        await openMenu();
        await page.getByTestId('checkbox-item').click();
        await flush();
        await openMenu();
        await page.getByTestId('radio-bottom').click();
        await flush();
        await expect.element(page.getByTestId('radio-bottom')).not.toBeInTheDocument();

        await page.getByTestId('external-reset').click();
        await flush();

        await openMenu();
        await expect
            .element(page.getByTestId('checkbox-item'))
            .toHaveAttribute('aria-checked', 'false');
        await expect.element(page.getByTestId('radio-top')).toHaveAttribute('aria-checked', 'true');
        await expect
            .element(page.getByTestId('radio-bottom'))
            .toHaveAttribute('aria-checked', 'false');
    });

    it('remembers unbound items across openings', async () => {
        render(DropdownMenuUnboundFixture, {});
        await flush();

        await openMenu();
        await page.getByTestId('checkbox-item').click();
        await flush();
        await openMenu();
        await page.getByTestId('radio-bottom').click();
        await flush();

        await openMenu();
        await expect
            .element(page.getByTestId('checkbox-item'))
            .toHaveAttribute('aria-checked', 'true');
        await expect
            .element(page.getByTestId('radio-bottom'))
            .toHaveAttribute('aria-checked', 'true');
    });
});
