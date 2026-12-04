import { tick } from 'svelte';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import DialogFixture from '../../fixtures/DialogFixture.svelte';
import SheetFixture from '../../fixtures/SheetFixture.svelte';
import { nextFrame, queryRequired, required, transitionsSettled } from '../../test-utils';

async function settleFrames() {
    await tick();
    await tick();
    await nextFrame();
    await nextFrame();
}

describe('Overlay motion with reduced motion', () => {
    it('opens the dialog without running animations', async () => {
        render(DialogFixture, { open: true });
        await settleFrames();

        const panel = queryRequired(document, '[data-ui="dialog-panel"]');
        const running = panel.getAnimations().filter((animation) => {
            return animation.playState === 'running';
        });
        expect(running).toHaveLength(0);
        expect(getComputedStyle(panel).opacity).toBe('1');
    });

    it('closes the dialog at once', async () => {
        expect(matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(true);
        render(DialogFixture, { open: true });
        await settleFrames();
        await transitionsSettled();

        const panel = queryRequired(document, '[data-ui="dialog-panel"]');
        queryRequired(panel, '[data-dialog-cancel]').click();
        await settleFrames();

        expect(panel.isConnected).toBe(false);
    });

    it('closes the sheet at once', async () => {
        render(SheetFixture, { open: true });
        await settleFrames();
        await transitionsSettled();

        const sheet = queryRequired(document, '[data-ui="sheet-content"]');
        const buttons = Array.from(sheet.querySelectorAll('button'));
        const close = required(
            buttons.find((button) => {
                return button.textContent?.trim() === 'Close';
            })
        );
        close.click();
        await settleFrames();

        expect(sheet.isConnected).toBe(false);
    });
});
