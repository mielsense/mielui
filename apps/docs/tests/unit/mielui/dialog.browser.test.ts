import { tick } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import DialogFixture from '../../fixtures/DialogFixture.svelte';
import { pageScrollLocked, queryRequired, required } from '../../test-utils';

/*
 * Browser-mode tests for dialog. These exercise mount/unmount, focus
 * management across the portal, click-outside, real keyboard event
 * propagation through document, and transition lifecycle -- i.e. the
 * checks that jsdom can't reliably perform.
 *
 * Per strategy Sec.7 (browser-runner policy): tests in this file justify
 * themselves against the list. Bullets: portal-mount/unmount, focus
 * trap across the portal boundary, click-outside, real keydown
 * dispatching through document, transition completion before content
 * becomes interactive.
 *
 * P3-F6 disambiguation: this file is where we find out whether the
 * close-doesn't-unmount issue is jsdom-only (these tests pass) or a
 * real Svelte 5 reactivity issue (these tests fail too).
 */

async function flush() {
    await tick();
    await tick();
}

afterEach(() => {
    document.body.style.overflow = '';
});

describe('Dialog -- open/closed mount in real browser', () => {
    it('does not render Dialog.Content when open=false', async () => {
        render(DialogFixture, { open: false });
        await flush();
        await expect.element(page.getByText('Dialog Title')).not.toBeInTheDocument();
    });

    it('renders Dialog.Content when open=true', async () => {
        render(DialogFixture, { open: true });
        await flush();
        await expect.element(page.getByText('Dialog Title')).toBeInTheDocument();
        await expect.element(page.getByText('Dialog Description')).toBeInTheDocument();
    });

    it('opens after clicking the test trigger', async () => {
        render(DialogFixture, { open: false });
        await flush();
        await expect.element(page.getByText('Dialog Title')).not.toBeInTheDocument();

        await page.getByTestId('trigger').click();
        await flush();
        await expect.element(page.getByText('Dialog Title')).toBeInTheDocument();
    });
});

describe('Dialog -- error browser chrome', () => {
    it('sets and restores theme-color while an error dialog is open', async () => {
        const themeColor = document.createElement('meta');
        themeColor.name = 'theme-color';
        themeColor.content = '#ffffff';
        document.head.append(themeColor);

        render(DialogFixture, { open: true, error: true });
        await flush();
        expect(themeColor.content).toBe('#dc2626');
        expect(page.getByText('Confirm').element().getAttribute('data-variant')).toBe(
            'destructive'
        );

        await page.getByText('Close').click();
        await flush();
        expect(themeColor.content).toBe('#ffffff');
        themeColor.remove();
    });
});

describe('Dialog -- close paths actually unmount (P3-F6 disambiguation)', () => {
    it('releases body lock across repeated open and close cycles', async () => {
        render(DialogFixture, { open: false });
        await flush();

        for (let cycle = 0; cycle < 5; cycle += 1) {
            await page.getByTestId('trigger').click();
            await flush();
            await expect.poll(pageScrollLocked).toBe(true);

            await page.getByText('Close').click();
            await flush();
            await expect.poll(pageScrollLocked).toBe(false);
        }
    }, 30_000);

    it('unmounts content when Close button is clicked', async () => {
        render(DialogFixture, { open: true });
        await flush();
        await expect.element(page.getByText('Dialog Title')).toBeInTheDocument();

        await page.getByText('Close').click();
        await flush();
        await expect.element(page.getByText('Dialog Title')).not.toBeInTheDocument();
    });

    it('unmounts content when Confirm button is clicked', async () => {
        render(DialogFixture, { open: true });
        await flush();
        await expect.element(page.getByText('Dialog Title')).toBeInTheDocument();

        await page.getByText('Confirm').click();
        await flush();
        await expect.element(page.getByText('Dialog Title')).not.toBeInTheDocument();
    });

    it('unmounts content when Escape is pressed', async () => {
        render(DialogFixture, { open: true });
        await flush();
        await expect.element(page.getByText('Dialog Title')).toBeInTheDocument();

        const dialog = document.querySelector('[role="dialog"]') as HTMLElement;
        dialog.focus();
        await userEvent.keyboard('{Escape}');
        await flush();
        await expect.element(page.getByText('Dialog Title')).not.toBeInTheDocument();
    });

    it('unmounts content on click outside (when allowClickOutside is true)', async () => {
        render(DialogFixture, { open: true, allowClickOutside: true });
        await flush();
        await new Promise((r) => setTimeout(r, 20));
        await expect.element(page.getByText('Dialog Title')).toBeInTheDocument();

        const overlay = document.querySelector('[data-ui="dialog-overlay"]') as HTMLElement;
        expect(overlay).toBeInTheDocument();
        await userEvent.click(overlay, { position: { x: 10, y: window.innerHeight - 20 } });
        await flush();
        await expect.element(page.getByText('Dialog Title')).not.toBeInTheDocument();
    });

    it('does NOT unmount on click outside when allowClickOutside is false', async () => {
        render(DialogFixture, { open: true, allowClickOutside: false });
        await flush();
        await new Promise((r) => setTimeout(r, 20));
        await expect.element(page.getByText('Dialog Title')).toBeInTheDocument();

        const overlay = document.querySelector('[data-ui="dialog-overlay"]') as HTMLElement;
        expect(overlay).toBeInTheDocument();
        await userEvent.click(overlay, { position: { x: 10, y: window.innerHeight - 20 } });
        await flush();
        await expect.element(page.getByText('Dialog Title')).toBeInTheDocument();
    });
});

describe('Dialog -- ARIA contract in browser', () => {
    it('uses the compact width when size is sm', async () => {
        render(DialogFixture, { open: true, size: 'sm' });
        await flush();

        const dialog = document.querySelector('[role="dialog"]') as HTMLElement;

        expect(dialog.className).toContain('max-w-sm');
        expect(page.getByText('Confirm').element().className).toContain('ml-auto');
    });

    it('uses the large width by default', async () => {
        render(DialogFixture, { open: true });
        await flush();

        const dialog = document.querySelector('[role="dialog"]') as HTMLElement;

        expect(dialog.className).toContain('max-w-xl');
        expect(page.getByText('Confirm').element().className).toContain('ml-auto');
    });

    it('uses the dedicated centered dialog motion', async () => {
        render(DialogFixture, { open: true });
        await flush();
        const dialog = document.querySelector('[role="dialog"]');
        const className = dialog?.getAttribute('class') ?? '';
        expect(dialog?.getAttribute('data-motion')).toBe('dialog');
        expect(className).toContain('origin-center');
    });

    it('animates the panel and backdrop with the shared modal motion classes', async () => {
        render(DialogFixture, { open: true });
        await flush();
        const dialog = queryRequired(document, '[role="dialog"]');
        const backdrop = queryRequired(document, '[data-ui="dialog-overlay"]');

        expect(dialog.classList).toContain('mielui-motion-modal');
        expect(backdrop.classList).toContain('mielui-motion-scrim');
    });

    it('sets role="dialog" by default', async () => {
        render(DialogFixture, { open: true });
        await flush();
        const dialog = document.querySelector('[role="dialog"]');
        expect(dialog).toBeInTheDocument();
    });

    it('sets aria-modal="true"', async () => {
        render(DialogFixture, { open: true });
        await flush();
        const dialog = document.querySelector('[role="dialog"]');
        expect(dialog?.getAttribute('aria-modal')).toBe('true');
    });

    it('sets aria-labelledby pointing to a real id', async () => {
        render(DialogFixture, { open: true });
        await flush();
        const dialog = document.querySelector('[role="dialog"]');
        const labelledBy = dialog?.getAttribute('aria-labelledby');
        expect(labelledBy).toBeTruthy();
        expect(document.getElementById(required(labelledBy))).toBeTruthy();
    });

    it('sets aria-describedby pointing to a real id', async () => {
        render(DialogFixture, { open: true });
        await flush();
        const dialog = document.querySelector('[role="dialog"]');
        const describedBy = dialog?.getAttribute('aria-describedby');
        expect(describedBy).toBeTruthy();
        expect(document.getElementById(required(describedBy))).toBeTruthy();
    });
});

describe('Dialog -- body scroll lock in browser', () => {
    it('keeps the dialog content surface scrollable while the page is locked', async () => {
        render(DialogFixture, { open: true });
        await flush();

        const dialog = document.querySelector('[role="dialog"]') as HTMLElement;
        const surface = dialog.firstElementChild as HTMLElement;
        await expect.poll(pageScrollLocked).toBe(true);
        expect(surface.className).toContain('overflow-y-auto');
        expect(surface.className).toContain('overscroll-contain');
    });

    it('locks body scroll when open', async () => {
        render(DialogFixture, { open: true });
        await flush();
        await expect.poll(pageScrollLocked).toBe(true);
    });

    it('restores body scroll when closed via Close button', async () => {
        render(DialogFixture, { open: true });
        await flush();
        await expect.poll(pageScrollLocked).toBe(true);

        await page.getByText('Close').click();
        await flush();
        await expect.poll(pageScrollLocked).toBe(false);
    });

    it('inerts the page outside the dialog', async () => {
        render(DialogFixture, { open: true });
        await flush();

        const trigger = queryRequired(document, '[data-testid="trigger"]');
        const dialog = queryRequired(document, '[role="dialog"]');
        await expect.poll(() => trigger.closest('[inert]') !== null).toBe(true);
        expect(dialog.closest('[inert]')).toBeNull();
    });
});

describe('Dialog -- focus management in browser', () => {
    it('places focus on a focusable inside the dialog after open', async () => {
        render(DialogFixture, { open: true });
        await flush();
        await new Promise((r) => setTimeout(r, 50));

        const dialog = document.querySelector('[role="dialog"]') as HTMLElement;
        expect(dialog.contains(document.activeElement)).toBe(true);
    });

    it('traps focus inside the dialog (Tab from last focusable cycles to first)', async () => {
        render(DialogFixture, { open: true });
        await flush();
        await new Promise((r) => setTimeout(r, 50));

        const dialog = document.querySelector('[role="dialog"]') as HTMLElement;
        const focusables = Array.from(
            dialog.querySelectorAll<HTMLElement>(
                'button, a[href], input, [tabindex]:not([tabindex="-1"])'
            )
        );
        const last = focusables[focusables.length - 1];
        const first = focusables[0];

        last.focus();
        expect(document.activeElement).toBe(last);

        await userEvent.keyboard('{Tab}');
        await flush();
        expect(document.activeElement).toBe(first);
    });
});

describe('Dialog -- focus restoration', () => {
    it('returns focus to the trigger after close', async () => {
        render(DialogFixture, { open: false });
        await flush();

        const trigger = page.getByTestId('trigger').element() as HTMLElement;
        trigger.focus();
        expect(document.activeElement).toBe(trigger);

        await page.getByTestId('trigger').click();
        await flush();
        await expect.element(page.getByText('Dialog Title')).toBeInTheDocument();

        await page.getByText('Close').click();
        await flush();
        await expect.element(page.getByText('Dialog Title')).not.toBeInTheDocument();
        expect(document.activeElement).toBe(trigger);
    });
});
