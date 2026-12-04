import { tick } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import TooltipSwapFixture from '../../fixtures/TooltipSwapFixture.svelte';

/*
 * Inside a Tooltip.Provider every Root shares one bubble. Moving to another trigger swaps the
 * label at once, while a one-word label that changes under the same trigger rolls in place.
 */

async function flush(ms = 30) {
    await tick();
    await new Promise((resolve) => setTimeout(resolve, ms));
}

function bubbles() {
    return document.querySelectorAll<HTMLElement>('[data-ui="tooltip-content"]');
}

function visibleLabel() {
    const element = bubbles()[0];
    if (!element) {
        return '';
    }
    const faces = element.querySelectorAll('.char-face');
    if (faces.length) {
        return Array.from(faces)
            .map((face) => face.textContent ?? '')
            .join('')
            .replace(/\s+/g, '');
    }

    return (element.textContent ?? '').replace(/\s+/g, '');
}

afterEach(() => {
    document.documentElement.style.removeProperty('--motion-duration-panel');
});

describe('Tooltip.Provider -- swapping triggers', () => {
    it('renders one shared bubble for every Root inside it', async () => {
        render(TooltipSwapFixture, {});
        await flush();

        expect(bubbles()).toHaveLength(1);
    });

    it('swaps the label at once when another trigger takes the open bubble', async () => {
        render(TooltipSwapFixture, {});
        await flush();

        await page.getByTestId('trigger-a').hover();
        await flush(80);
        expect(visibleLabel()).toContain('Alpha');

        await page.getByTestId('trigger-b').hover();
        await new Promise((resolve) => setTimeout(resolve, 25));

        expect(visibleLabel()).toBe('Bravo');
        expect(bubbles()[0]?.hasAttribute('data-open')).toBe(true);
    });

    it('describes the trigger with the plain label while the visible one rolls', async () => {
        render(TooltipSwapFixture, {});
        await flush();

        await page.getByTestId('trigger-b').hover();
        await flush(80);

        await expect.element(page.getByTestId('trigger-b')).toHaveAccessibleDescription('Bravo');
    });

    it('rolls a one-word label that changes under the same trigger', async () => {
        const view = render(TooltipSwapFixture, { label: 'Copy' });
        await flush();

        await page.getByTestId('trigger-a').hover();
        await flush(80);
        expect(visibleLabel()).toBe('Copy');

        await view.rerender({ label: 'Copied' });
        await flush(20);

        expect(bubbles()[0]?.querySelector('scritto-text')).not.toBeNull();
        await expect.poll(visibleLabel).toBe('Copied');
    });

    it('replaces the label without rolling when motion is off', async () => {
        document.documentElement.style.setProperty('--motion-duration-panel', '0ms');
        const view = render(TooltipSwapFixture, { label: 'Copy' });
        await flush();

        await page.getByTestId('trigger-a').hover();
        await flush(80);
        await view.rerender({ label: 'Copied' });
        await flush(20);

        const label = bubbles()[0]?.querySelector('.mielui-tooltip-label');
        expect(label?.textContent).toBe('Copied');
        expect(label?.querySelector('scritto-text')).toBeNull();
    });
});
