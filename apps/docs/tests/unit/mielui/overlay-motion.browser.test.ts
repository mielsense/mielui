import { tick } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import DialogFixture from '../../fixtures/DialogFixture.svelte';
import SheetFixture from '../../fixtures/SheetFixture.svelte';
import { nextFrame, queryRequired, transitionsSettled } from '../../test-utils';

const ZERO_DURATION_STYLE_ID = 'overlay-motion-zero-duration';

async function flush() {
    await tick();
    await tick();
}

function recordAttributes(target: Node) {
    const seen = new Set<string>();
    const observer = new MutationObserver((records) => {
        for (const record of records) {
            const element = record.target;
            if (record.attributeName && element instanceof HTMLElement) {
                if (element.hasAttribute(record.attributeName)) {
                    seen.add(`${element.dataset.ui}:${record.attributeName}`);
                }
            }
            for (const node of record.addedNodes) {
                if (!(node instanceof HTMLElement)) {
                    continue;
                }
                for (const attribute of node.getAttributeNames()) {
                    seen.add(`${node.dataset.ui}:${attribute}`);
                }
            }
        }
    });
    observer.observe(target, {
        attributes: true,
        childList: true,
        subtree: true
    });

    return {
        seen,
        stop() {
            observer.disconnect();
        }
    };
}

function useZeroDurations() {
    const style = document.createElement('style');
    style.id = ZERO_DURATION_STYLE_ID;
    style.textContent = `
        :root {
            --motion-duration-modal-in: 0ms;
            --motion-duration-modal-out: 0ms;
            --motion-duration-overlay: 0ms;
            --motion-duration-sheet: 0ms;
            --motion-duration-sheet-out: 0ms;
            --motion-duration-spring: 0ms;
        }
    `;
    document.head.append(style);
}

afterEach(() => {
    document.getElementById(ZERO_DURATION_STYLE_ID)?.remove();
});

describe('Overlay motion', () => {
    it('starts the dialog from data-starting-style and settles open', async () => {
        render(DialogFixture, { open: false });
        await flush();
        const attributes = recordAttributes(document.body);

        await page.getByTestId('trigger').click();
        await flush();
        await transitionsSettled();
        attributes.stop();

        const panel = queryRequired(document, '[data-ui="dialog-panel"]');
        const backdrop = queryRequired(document, '[data-ui="dialog-overlay"]');
        expect(attributes.seen).toContain('dialog-panel:data-starting-style');
        expect(attributes.seen).toContain('dialog-overlay:data-starting-style');
        expect(panel.hasAttribute('data-starting-style')).toBe(false);
        expect(backdrop.hasAttribute('data-starting-style')).toBe(false);
        expect(getComputedStyle(panel).opacity).toBe('1');
        expect(getComputedStyle(panel).scale).toBe('none');
    });

    it('keeps the dialog mounted with data-ending-style until its exit finishes', async () => {
        render(DialogFixture, { open: true });
        await flush();
        await transitionsSettled();

        await page.getByText('Close').click();
        await flush();

        const panel = queryRequired(document, '[data-ui="dialog-panel"]');
        expect(panel.isConnected).toBe(true);
        expect(panel.hasAttribute('data-ending-style')).toBe(true);

        await transitionsSettled();
        await expect.element(page.getByText('Dialog Title')).not.toBeInTheDocument();
    });

    it('keeps the sheet mounted while it slides out', async () => {
        render(SheetFixture, { open: true });
        await flush();
        await transitionsSettled();

        await page.getByText('Close').click();
        await flush();

        const sheet = queryRequired(document, '[data-ui="sheet-content"]');
        expect(sheet.hasAttribute('data-ending-style')).toBe(true);

        await transitionsSettled();
        await expect.element(page.getByText('Sheet Title')).not.toBeInTheDocument();
    });

    it('closes at once when the motion durations are zero', async () => {
        useZeroDurations();
        render(DialogFixture, { open: true });
        await flush();
        await transitionsSettled();

        const panel = queryRequired(document, '[data-ui="dialog-panel"]');
        expect(getComputedStyle(panel).transitionDuration).toBe('0s, 0s, 0s, 0s, 0s');
        queryRequired(panel, '[data-dialog-cancel]').click();
        await flush();
        await nextFrame();
        await nextFrame();

        expect(panel.isConnected).toBe(false);
    });
});
