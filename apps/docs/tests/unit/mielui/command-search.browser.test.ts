import { tick } from 'svelte';
import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import CommandSearchFixture from '../../fixtures/CommandSearchFixture.svelte';
import { queryRequired } from '../../test-utils';

async function search(query: string) {
    render(CommandSearchFixture);
    await expect.element(page.getByPlaceholder('Search commands')).toBeVisible();
    await page.getByPlaceholder('Search commands').fill(query);
    await tick();
    await tick();
}

function visibleOptions() {
    const options = Array.from(document.querySelectorAll<HTMLElement>('[role="option"]'));

    return options
        .filter((option) => {
            return !option.hidden && option.offsetParent !== null;
        })
        .map((option) => {
            return option.textContent?.trim();
        });
}

function highlightedOption() {
    const input = queryRequired<HTMLInputElement>(document, '[role="combobox"]');
    const id = input.getAttribute('aria-activedescendant');
    if (!id) {
        return null;
    }

    return document.getElementById(id)?.textContent?.trim() ?? null;
}

describe('Command search', () => {
    it('shows and highlights an exact name match', async () => {
        await search('save file');

        await expect.poll(visibleOptions).toEqual(['Save file']);
        expect(highlightedOption()).toBe('Save file');
    });

    it('matches word initials and highlights the best match', async () => {
        await search('ts');

        await expect.poll(visibleOptions).toEqual(['Toggle sidebar']);
        expect(highlightedOption()).toBe('Toggle sidebar');
    });

    it('keeps written order and highlights the strongest match', async () => {
        await search('of');

        await expect.poll(visibleOptions).toEqual(['Profile', 'Open file']);
        await expect.poll(highlightedOption).toBe('Open file');
    });

    it('shows the empty state and no highlight when nothing matches', async () => {
        await search('zzq');

        await expect.poll(visibleOptions).toEqual([]);
        await expect.element(page.getByText('No results found')).toBeVisible();
        expect(highlightedOption()).toBeNull();
    });
});
