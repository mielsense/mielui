import { tick } from 'svelte';
import { describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import HoverCardFixture from '../../fixtures/HoverCardFixture.svelte';

async function flush() {
    await tick();
    await tick();
    await new Promise((r) => setTimeout(r, 20));
}

describe('HoverCard -- closed initially', () => {
    it('content is not in the DOM before hover', async () => {
        render(HoverCardFixture, { delay: 10, closeDelay: 10 });
        await flush();
        await expect.element(page.getByTestId('hovercard-title')).not.toBeInTheDocument();
    });
});

describe('HoverCard -- hover opens after delay', () => {
    it('content appears after pointer enters the trigger', async () => {
        render(HoverCardFixture, { delay: 10, closeDelay: 10 });
        await flush();

        await page.getByTestId('hovercard-trigger').hover();
        await new Promise((r) => setTimeout(r, 80));
        await flush();

        await expect.element(page.getByTestId('hovercard-title')).toBeInTheDocument();
        await expect.element(page.getByTestId('hovercard-description')).toBeInTheDocument();
    });

    it('role="dialog" with aria-modal="false" is set on the rendered content', async () => {
        render(HoverCardFixture, { delay: 10, closeDelay: 10 });
        await flush();
        await page.getByTestId('hovercard-trigger').hover();
        await new Promise((r) => setTimeout(r, 80));
        await flush();

        const dialog = document.querySelector('[data-ui="hover-card-content"]');
        expect(dialog).toBeInTheDocument();
        expect(dialog?.getAttribute('role')).toBe('dialog');
        expect(dialog?.getAttribute('aria-modal')).toBe('false');
    });

    it('uses default delay of 200ms when not overridden (does NOT open at <100ms)', async () => {
        render(HoverCardFixture, {});
        await flush();
        await page.getByTestId('hovercard-trigger').hover();
        await new Promise((r) => setTimeout(r, 40));
        await flush();

        expect(document.querySelector('[data-testid="hovercard-title"]')).not.toBeInTheDocument();
    });
});

describe('HoverCard -- leave closes after closeDelay', () => {
    it('content goes away after pointer leaves the trigger', async () => {
        render(HoverCardFixture, { delay: 10, closeDelay: 10 });
        await flush();

        await page.getByTestId('hovercard-trigger').hover();
        await new Promise((r) => setTimeout(r, 80));
        await flush();
        await expect.element(page.getByTestId('hovercard-title')).toBeInTheDocument();

        await page.getByTestId('hovercard-trigger').unhover();
        await new Promise((r) => setTimeout(r, 100));
        await flush();

        await expect.element(page.getByTestId('hovercard-title')).not.toBeInTheDocument();
    });
});

describe('HoverCard -- trigger element shape', () => {
    it('renders a keyboard-focusable button when no href', async () => {
        render(HoverCardFixture, { delay: 10, closeDelay: 10 });
        await flush();
        const wrapper = document.querySelector('[data-testid="hovercard-trigger"]')?.parentElement;
        expect(wrapper?.tagName.toLowerCase()).toBe('button');
        expect((wrapper as HTMLButtonElement).tabIndex).toBe(0);
    });

    it('renders trigger as <a> when href is provided', async () => {
        render(HoverCardFixture, {
            delay: 10,
            closeDelay: 10,
            triggerHref: '/user/123'
        });
        await flush();
        const wrapper = document.querySelector('[data-testid="hovercard-trigger"]')?.parentElement;
        expect(wrapper?.tagName.toLowerCase()).toBe('a');
        expect((wrapper as HTMLAnchorElement | null)?.getAttribute('href')).toBe('/user/123');
    });
});

describe('HoverCard -- keyboard and press', () => {
    it('a click on a button trigger opens and closes the card without waiting', async () => {
        render(HoverCardFixture, { delay: 5000, closeDelay: 10 });
        await flush();

        const trigger = page.getByTestId('hovercard-trigger').element().parentElement;
        trigger?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        await expect.element(page.getByTestId('hovercard-title')).toBeInTheDocument();

        trigger?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        await expect.element(page.getByTestId('hovercard-title')).not.toBeInTheDocument();
    });

    it('keyboard focus opens the card after the delay and Escape closes it', async () => {
        render(HoverCardFixture, { delay: 10, closeDelay: 10 });
        await flush();

        await userEvent.tab();
        await userEvent.tab();
        await expect.element(page.getByTestId('hovercard-title')).toBeInTheDocument();

        await userEvent.keyboard('{Escape}');

        await expect.element(page.getByTestId('hovercard-title')).not.toBeInTheDocument();
        expect(document.activeElement).toBe(
            page.getByTestId('hovercard-trigger').element().parentElement
        );
    });
});
