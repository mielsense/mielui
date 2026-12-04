import { describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import DrawerFixture from '../../fixtures/DrawerFixture.svelte';
import { pageScrollLocked, queryRequired, transitionsSettled } from '../../test-utils';

async function openDrawer(side: 'top' | 'right' | 'bottom' | 'left' = 'bottom') {
    render(DrawerFixture, { side });
    const trigger = page.getByTestId('trigger');
    await trigger.click();
    await expect.element(page.getByRole('dialog')).toBeVisible();
    await transitionsSettled();

    return trigger;
}

async function pressAt(x: number, y: number) {
    const target = document.elementFromPoint(x, y);
    if (!(target instanceof HTMLElement)) {
        throw new Error(`Expected an element at ${x}, ${y}`);
    }
    const rect = target.getBoundingClientRect();
    await userEvent.click(target, {
        position: {
            x: x - rect.left,
            y: y - rect.top
        }
    });

    return target;
}

describe('Drawer', () => {
    it('opens as a labelled modal from the trigger and locks page scroll', async () => {
        await openDrawer();

        const dialog = page.getByRole('dialog');
        await expect.element(dialog).toHaveAccessibleName('Drawer Title');
        await expect.element(dialog).toHaveAccessibleDescription('Drawer Description');
        const content = queryRequired(document, '[data-ui="drawer-content"]');
        expect(content.dataset.side).toBe('bottom');
        expect(content.contains(document.activeElement)).toBe(true);
        const handle = queryRequired(document, '[data-ui="drawer-handle"]');
        expect(handle.getAttribute('aria-hidden')).toBe('true');
        await expect.poll(pageScrollLocked).toBe(true);
    });

    it('closes on Escape and returns focus to the trigger', async () => {
        const trigger = await openDrawer();

        await userEvent.keyboard('{Escape}');

        await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
        await expect.element(trigger).toHaveFocus();
        await expect.poll(pageScrollLocked).toBe(false);
    });

    it('closes when the backdrop is pressed', async () => {
        await openDrawer();

        const target = await pressAt(8, 8);
        expect(target.closest('[data-ui="drawer-content"]')).toBeNull();

        await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
    });

    it('closes when the gap beside the panel is pressed', async () => {
        await openDrawer();

        const content = queryRequired(document, '[data-ui="drawer-content"]');
        const panel = queryRequired(document, '[data-ui="drawer-panel"]');
        const panelRect = panel.getBoundingClientRect();
        const gapY = (panelRect.bottom + window.innerHeight) / 2;
        expect(window.innerHeight - panelRect.bottom).toBeGreaterThan(2);

        const target = await pressAt(panelRect.left + panelRect.width / 2, gapY);
        expect(panel.contains(target)).toBe(false);
        expect(content.contains(target)).toBe(false);

        await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
    });

    it('keeps the drawer open when its panel is pressed', async () => {
        await openDrawer();

        await page.getByTestId('inside').click();

        await expect.element(page.getByRole('dialog')).toBeVisible();
    });

    it('places a side drawer against its edge', async () => {
        await openDrawer('right');

        const content = queryRequired(document, '[data-ui="drawer-content"]');
        const panel = queryRequired(document, '[data-ui="drawer-panel"]');
        expect(content.dataset.side).toBe('right');
        const panelRect = panel.getBoundingClientRect();
        expect(window.innerWidth - panelRect.right).toBeLessThan(24);
        expect(panelRect.left).toBeGreaterThan(window.innerWidth - panelRect.right);
    });
});
