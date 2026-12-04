import { dynamicWidth } from '@mielui/svelte/utils';
import { afterEach, describe, expect, it } from 'vitest';

function rect(width: number, height = 32): DOMRect {
    return {
        left: 0,
        top: 0,
        width,
        height,
        right: width,
        bottom: height,
        x: 0,
        y: 0,
        toJSON: () => ({})
    };
}

function mockLayout(item: HTMLElement, width: number) {
    Object.defineProperty(item, 'getBoundingClientRect', {
        value: () => rect(width),
        configurable: true
    });
    Object.defineProperty(item, 'getClientRects', {
        value: () => [rect(width)],
        configurable: true
    });
    Object.defineProperty(item, 'offsetWidth', {
        value: width,
        configurable: true
    });
}

function setup(widths: number[]) {
    const panel = document.createElement('div');
    panel.setAttribute('data-ui', 'popover-content');
    const surface = document.createElement('div');
    const items = widths.map((width) => {
        const item = document.createElement('button');
        item.dataset.collectionItem = '';
        mockLayout(item, width);
        surface.append(item);
        return item;
    });
    panel.append(surface);
    document.body.append(panel);
    return { panel, surface, items };
}

async function settle() {
    await Promise.resolve();
    await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    );
}

afterEach(() => {
    document.body.replaceChildren();
});

describe('dynamicWidth', () => {
    it('sizes the panel to the largest item plus a 16px buffer', async () => {
        const { panel, surface } = setup([100, 140, 80]);
        const detach = dynamicWidth()(surface);
        await settle();
        expect(panel.style.width).toBe('156px');
        detach?.();
    });

    it('skips hidden items when measuring', async () => {
        const { panel, surface, items } = setup([200, 100]);
        items[0]?.setAttribute('hidden', '');
        const detach = dynamicWidth()(surface);
        await settle();
        expect(panel.style.width).toBe('116px');
        detach?.();
    });

    it('re-measures when items are added', async () => {
        const { panel, surface } = setup([100]);
        const detach = dynamicWidth()(surface);
        await settle();
        expect(panel.style.width).toBe('116px');

        const extra = document.createElement('button');
        extra.dataset.collectionItem = '';
        mockLayout(extra, 200);
        surface.append(extra);
        await settle();
        expect(panel.style.width).toBe('216px');
        detach?.();
    });

    it('clears the width when detached', async () => {
        const { panel, surface } = setup([140]);
        const detach = dynamicWidth()(surface);
        await settle();
        expect(panel.style.width).toBe('156px');

        detach?.();
        expect(panel.style.width).toBe('');
    });
});
