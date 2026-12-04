import { tick } from 'svelte';
import { describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import RichExample from '../../../src/routes/docs/components/tooltip/examples/rich.svelte';
import TooltipFixture from '../../fixtures/TooltipFixture.svelte';
import TooltipIconFixture from '../../fixtures/TooltipIconFixture.svelte';
import TooltipMenuFixture from '../../fixtures/TooltipMenuFixture.svelte';

/*
 * A tooltip that closed less than 400ms ago makes the next one open at once, so a test that
 * measures the delay first waits that long.
 *
 * Each Tooltip.Root renders its own ui-sdk tooltip in the top layer. Tests assert its public
 * surface:
 *   - Trigger is the button, named or described by the content
 *   - hover-to-open with the Root's delay (500ms by default)
 *   - keyboard focus opens at once; a click that focuses waits for the delay
 *   - leaving closes after closeDelay, and Escape closes with focus kept
 */

async function flush(ms = 20) {
    await tick();
    await tick();
    await new Promise((resolve) => setTimeout(resolve, ms));
}

function content() {
    return document.querySelector<HTMLElement>('[data-ui="tooltip-content"]');
}

function tooltipShown() {
    return content()?.hasAttribute('data-open') ?? false;
}

describe('Tooltip -- trigger', () => {
    it('renders the trigger as a button and keeps the content closed', async () => {
        render(TooltipFixture, { delay: 10, closeDelay: 10 });
        await flush();

        const trigger = page.getByTestId('tooltip-trigger').element();
        expect(trigger.tagName).toBe('BUTTON');
        expect(trigger.parentElement?.getAttribute('role')).not.toBe('presentation');
        expect(tooltipShown()).toBe(false);
    });

    it('describes a trigger that has its own name', async () => {
        render(TooltipIconFixture, {});
        await flush();

        const trigger = page.getByTestId('text-trigger').element();
        const describedBy = trigger.getAttribute('aria-describedby') ?? '';
        const description = describedBy
            .split(/\s+/)
            .map((id) => document.getElementById(id)?.textContent ?? '')
            .join(' ');

        expect(description).toContain('Anyone with the link can view');
        await expect.element(page.getByRole('button', { name: 'Share' })).toBeInTheDocument();
    });

    it('names an icon-only trigger before any hover', async () => {
        render(TooltipIconFixture, {});
        await flush();

        await expect.element(page.getByRole('button', { name: 'Bookmark' })).toBeInTheDocument();
    });

    it('gives each trigger in the rich Provider example a name before any hover', async () => {
        render(RichExample, {});
        await flush();

        const triggers = document.querySelectorAll<HTMLButtonElement>('button');
        expect(triggers.length).toBeGreaterThan(0);
        for (const trigger of triggers) {
            await expect.element(trigger).toHaveAccessibleName();
        }
        expect(tooltipShown()).toBe(false);
    });
});

describe('Tooltip -- hover opens after the configured delay', () => {
    it('opens after the pointer enters the trigger', async () => {
        render(TooltipFixture, { delay: 10, closeDelay: 10 });
        await flush();

        await page.getByTestId('tooltip-trigger').hover();
        await flush(80);

        expect(tooltipShown()).toBe(true);
    });

    it('sets role="tooltip" on the content without aria-modal', async () => {
        render(TooltipFixture, { delay: 10, closeDelay: 10 });
        await flush();
        await page.getByTestId('tooltip-trigger').hover();
        await flush(80);

        const tooltip = content();
        expect(tooltip?.getAttribute('role')).toBe('tooltip');
        expect(tooltip?.hasAttribute('aria-modal')).toBe(false);
        expect(tooltip?.textContent).toContain('Tooltip content');
    });

    it('uses the default pointer delay of 500ms when not overridden', async () => {
        await flush(450);
        render(TooltipFixture, {});
        await flush();

        await page.getByTestId('tooltip-trigger').hover();
        await flush(250);
        expect(tooltipShown()).toBe(false);

        await flush(400);
        expect(tooltipShown()).toBe(true);
    });
});

describe('Tooltip -- focus', () => {
    it('a click that focuses the trigger does not open it', async () => {
        render(TooltipFixture, {});
        await flush();

        await page.getByTestId('tooltip-trigger').click();
        await flush(150);

        expect(document.activeElement).toBe(page.getByTestId('tooltip-trigger').element());
        expect(tooltipShown()).toBe(false);
    });

    it('keyboard focus opens at once, whatever the pointer delay', async () => {
        render(TooltipFixture, { delay: 5000 });
        await flush();

        await userEvent.tab();
        await flush();

        expect(document.activeElement).toBe(page.getByTestId('tooltip-trigger').element());
        expect(tooltipShown()).toBe(true);
    });

    it('Escape closes the tooltip and keeps focus on the trigger', async () => {
        render(TooltipFixture, { delay: 5000 });
        await flush();

        await userEvent.tab();
        await flush();
        expect(tooltipShown()).toBe(true);

        await userEvent.keyboard('{Escape}');
        await flush(50);

        expect(tooltipShown()).toBe(false);
        expect(document.activeElement).toBe(page.getByTestId('tooltip-trigger').element());
    });
});

describe('Tooltip -- leave closes after closeDelay', () => {
    it('closes after the pointer leaves the trigger', async () => {
        render(TooltipFixture, { delay: 10, closeDelay: 10 });
        await flush();

        await page.getByTestId('tooltip-trigger').hover();
        await flush(80);
        expect(tooltipShown()).toBe(true);

        await page.getByTestId('tooltip-trigger').unhover();
        await flush(200);

        expect(tooltipShown()).toBe(false);
    });
});

describe('Tooltip -- render onto another trigger', () => {
    it('keeps the tooltip and the dropdown menu working on one DropdownMenu.Trigger', async () => {
        render(TooltipMenuFixture, {});
        await flush();

        const trigger = page.getByTestId('menu-trigger');
        await expect.element(trigger).toHaveAttribute('aria-haspopup', 'menu');
        await expect.element(trigger).toHaveAccessibleDescription('More actions');

        await trigger.hover();
        await flush(80);
        expect(tooltipShown()).toBe(true);

        await trigger.click();
        await flush();
        await expect.element(page.getByTestId('menu-item')).toBeInTheDocument();
        await expect.element(trigger).toHaveAttribute('aria-expanded', 'true');
    });
});
