import { tick } from 'svelte';
import { expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import ComboboxFixture from '../../fixtures/ComboboxFixture.svelte';

it('disables result filtering motion when reduced motion is requested', async () => {
    render(ComboboxFixture, {});
    await page.getByTestId('combobox-trigger').click();

    const apple = page
        .getByText('Apple')
        .element()
        .closest<HTMLElement>('[data-ui="combobox-result"]');
    if (!apple) {
        throw new Error('Missing result motion wrapper');
    }
    const search = page.getByPlaceholder('Search fruits').element() as HTMLInputElement;
    search.value = 'cherry';
    search.dispatchEvent(new InputEvent('input', { bubbles: true, data: 'cherry' }));
    await tick();
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

    expect(window.matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(true);
    expect(apple).toHaveAttribute('data-visible', 'false');
    expect(apple.getAnimations()).toHaveLength(0);
    expect(apple.getBoundingClientRect().height).toBe(0);
});
