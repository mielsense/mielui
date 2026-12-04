import { expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import HeatmapTooltipFixture from '../../fixtures/HeatmapTooltipFixture.svelte';

it('shares one positioned tooltip across focused cells and dismisses on Escape', async () => {
    render(HeatmapTooltipFixture);
    await userEvent.tab();
    await expect
        .poll(() => document.querySelector('[data-ui=heatmap-tooltip]')?.textContent)
        .toContain('Contributions 12');
    expect(document.querySelector('[data-date="2026-09-15"]')?.hasAttribute('title')).toBe(false);
    await userEvent.keyboard('{ArrowUp}');
    await expect
        .poll(() => document.querySelector('[data-ui=heatmap-tooltip]')?.textContent)
        .toContain('Sep 14, 2026');
    expect(document.querySelectorAll('[data-ui=heatmap-tooltip]')).toHaveLength(1);
    await userEvent.keyboard('{Escape}');
    await expect.poll(() => document.querySelector('[data-ui=heatmap-tooltip]')).toBeNull();
});

it('retains native titles when the optional tooltip part is omitted', async () => {
    render(HeatmapTooltipFixture, { tooltip: false });
    expect(document.querySelector('[data-date="2026-09-15"]')?.getAttribute('title')).toContain(
        '12 contributions'
    );
});

it('starts live cell motion and tears it down when live animation turns off', async () => {
    function liveAnimations() {
        return document
            .getAnimations()
            .filter((animation) => animation.effect?.getTiming().iterations === Infinity);
    }

    const { rerender } = render(HeatmapTooltipFixture, { animation: 'live' });
    const cells = document.querySelectorAll('[data-ui="heatmap-cell"]').length;
    expect(cells).toBeGreaterThan(0);
    await expect.poll(() => liveAnimations().length).toBe(cells);

    await rerender({ animation: 'none' });
    await expect.poll(() => liveAnimations().length).toBe(0);

    await rerender({ animation: 'live' });
    await expect.poll(() => liveAnimations().length).toBe(cells);
});
