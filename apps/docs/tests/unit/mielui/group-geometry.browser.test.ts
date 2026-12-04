import { expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import GroupGeometryFixture from '../../fixtures/GroupGeometryFixture.svelte';

function element(selector: string) {
    const result = document.querySelector<HTMLElement>(selector);
    if (!result) {
        throw new Error(`Missing fixture element: ${selector}`);
    }
    return result;
}

it('joins controls at matching border-box heights across all button sizes', async () => {
    render(GroupGeometryFixture);
    await new Promise((resolve) => requestAnimationFrame(resolve));
    for (const group of document.querySelectorAll<HTMLElement>('[data-ui=group][data-testid]')) {
        const controls = [...group.children].filter((child) => {
            const part = child.getAttribute('data-ui');
            return part !== null && part !== 'group-separator';
        });
        expect(controls, group.dataset.testid).toHaveLength(2);
        const [first, last] = controls.map((element) => element.getBoundingClientRect());
        expect(first.height, group.dataset.testid).toBeCloseTo(last.height, 1);
        expect(first.top, group.dataset.testid).toBeCloseTo(last.top, 1);
        expect(getComputedStyle(controls[0]).borderRightWidth).toBe('0px');
        expect(getComputedStyle(controls[1]).borderLeftWidth).toBe('0px');
    }
    const height = (size: string) =>
        element(`[data-testid="input-${size}"]`).getBoundingClientRect().height;
    expect(height('sm')).toBeLessThan(height('md'));
    expect(height('md')).toBeLessThanOrEqual(height('lg'));
});

it('keeps table badges intrinsic rather than filling their cell', () => {
    render(GroupGeometryFixture);
    const badge = element('[data-ui="badge"]');
    expect(badge.getBoundingClientRect().width).toBeLessThan(
        element('td').getBoundingClientRect().width / 2
    );
});

function trailingControl(group: HTMLElement) {
    const controls = group.querySelectorAll<HTMLElement>(
        ':scope > [data-ui]:not([popover]):not([data-ui$=-content]):not([data-ui=group-separator])'
    );
    return controls[controls.length - 1];
}

it.each(['select', 'combobox', 'tooltip'])(
    'keeps the end edge of a trailing %s trigger whose closed content stays mounted',
    async (kind) => {
        render(GroupGeometryFixture);
        const group = element(`[data-trailing="${kind}"]`);
        const style = getComputedStyle(trailingControl(group));

        expect(group.querySelector(':scope > [data-ui$=-content]')).not.toBeNull();
        expect(style.borderLeftWidth).toBe('0px');
        expect(style.borderRightWidth).not.toBe('0px');
        expect(style.borderTopRightRadius).not.toBe('0px');
    }
);

it.each(['select', 'combobox'])(
    'keeps a trailing %s trigger and its open popup whole',
    async (kind) => {
        render(GroupGeometryFixture);
        const group = element(`[data-trailing="${kind}"]`);
        const trigger = trailingControl(group);

        await userEvent.click(trigger);
        await expect
            .poll(() => group.querySelector(':scope > [popover]')?.matches(':popover-open'))
            .toBe(true);

        const popup = element(`[data-trailing="${kind}"] > [popover]`);
        const triggerStyle = getComputedStyle(trigger);
        const popupStyle = getComputedStyle(popup);

        expect(triggerStyle.borderRightWidth).not.toBe('0px');
        expect(triggerStyle.borderTopRightRadius).not.toBe('0px');
        expect(popupStyle.position).not.toBe('relative');
        expect(popupStyle.borderLeftWidth).toBe(popupStyle.borderRightWidth);
        expect(popupStyle.borderTopLeftRadius).toBe(popupStyle.borderTopRightRadius);
        expect(popupStyle.borderBottomLeftRadius).toBe(popupStyle.borderBottomRightRadius);
    }
);
