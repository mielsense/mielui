import { describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import DisclosureTransitionsFixture from '../../fixtures/DisclosureTransitionsFixture.svelte';

describe.each(['reasoning', 'tool'] as const)('%s content transitions', (family) => {
    it('forwards transition events and completes after each animation', async () => {
        const events: string[] = [];
        render(DisclosureTransitionsFixture, {
            family,
            log: events
        });
        const trigger = page.getByRole('button');

        await userEvent.click(trigger);
        await expect.poll(() => events).toEqual(['outrostart', 'outroend', 'complete:false']);

        await userEvent.click(trigger);
        await expect
            .poll(() => events)
            .toEqual([
                'outrostart',
                'outroend',
                'complete:false',
                'introstart',
                'introend',
                'complete:true'
            ]);
    });

    it('completes only the latest change when toggled mid-transition', async () => {
        const events: string[] = [];
        render(DisclosureTransitionsFixture, {
            family,
            log: events
        });
        const trigger = page.getByRole('button').element();

        function toggle() {
            trigger.dispatchEvent(
                new MouseEvent('click', {
                    bubbles: true
                })
            );
        }

        toggle();
        await new Promise((resolve) => {
            requestAnimationFrame(resolve);
        });
        toggle();
        await expect.poll(() => events.at(-1)).toBe('complete:true');
        await new Promise((resolve) => {
            setTimeout(resolve, 400);
        });

        expect(events.filter((event) => event.startsWith('complete:'))).toEqual(['complete:true']);
    });
});
