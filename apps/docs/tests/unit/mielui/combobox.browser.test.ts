import { tick } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import BasicComboboxExample from '../../../src/routes/docs/components/combobox/examples/basic.svelte';
import ComboboxFixture from '../../fixtures/ComboboxFixture.svelte';
import ComboboxRankFixture from '../../fixtures/ComboboxRankFixture.svelte';

async function flush() {
    await tick();
    await tick();
    await new Promise((r) => setTimeout(r, 20));
}

async function openCombobox() {
    await page.getByTestId('combobox-trigger').click();
    await flush();
}

async function expectHighlightToMatchOption(option: ReturnType<typeof page.getByText>) {
    await option.hover();
    await new Promise((r) => setTimeout(r, 300));

    expectHighlightBoundsToMatch(option.element());
}

function expectHighlightBoundsToMatch(option: HTMLElement | SVGElement) {
    const optionBounds = option.getBoundingClientRect();
    const highlightBounds = document
        .querySelector<HTMLElement>('.mielui-item-highlight')
        ?.getBoundingClientRect();

    expect(highlightBounds?.top).toBe(optionBounds.top);
    expect(highlightBounds?.left).toBe(optionBounds.left);
    expect(highlightBounds?.width).toBe(optionBounds.width);
    expect(highlightBounds?.height).toBe(optionBounds.height);
}

function expectOptionToBeFilteredOut(value: string) {
    const option = document.querySelector(`[data-ui="combobox-result"] [data-value="${value}"]`);
    if (!option) {
        expect(option).toBeNull();
        return;
    }

    const motion = option.closest('[data-ui="combobox-result"]');

    expect(motion).toHaveAttribute('data-visible', 'false');
    expect(motion).toHaveAttribute('aria-hidden', 'true');
    expect(motion).toHaveAttribute('inert');
}

describe('Combobox -- open and close', () => {
    it('hides items initially', async () => {
        render(ComboboxFixture, {});
        await flush();
        await expect.element(page.getByText('Apple')).not.toBeVisible();
    });

    it('shows items + search input after opening', async () => {
        render(ComboboxFixture, {});
        await flush();
        await openCombobox();

        await expect.element(page.getByText('Apple')).toBeInTheDocument();
        await expect.element(page.getByText('Banana')).toBeInTheDocument();
        await expect.element(page.getByText('Cherry')).toBeInTheDocument();
        await expect.element(page.getByPlaceholder('Search fruits')).toBeInTheDocument();
    });

    it('closes on Escape', async () => {
        render(ComboboxFixture, {});
        await flush();
        await openCombobox();

        await userEvent.keyboard('{Escape}');
        await flush();
        await expect.element(page.getByText('Apple')).not.toBeVisible();
    });

    it('closes on click outside', async () => {
        render(ComboboxFixture, {});
        await flush();
        await openCombobox();
        await expect.element(page.getByText('Apple')).toBeInTheDocument();

        const outside = document.createElement('button');
        outside.textContent = 'outside';
        outside.style.position = 'fixed';
        outside.style.left = '8px';
        outside.style.top = '8px';
        document.body.append(outside);
        await new Promise((r) => setTimeout(r, 20));
        await page.getByRole('button', { name: 'outside', exact: true }).click({ force: true });
        await flush();
        await expect.element(page.getByText('Apple')).not.toBeVisible();
        outside.remove();
    });
});

describe('Combobox -- trigger settings', () => {
    it('submits the value under the trigger name and runs onopen before opening', async () => {
        const onopen = vi.fn();
        render(ComboboxFixture, {
            name: 'fruit',
            onopen
        });
        await flush();

        expect(document.querySelector('[name="fruit"]')).toBeInTheDocument();
        await openCombobox();
        expect(onopen).toHaveBeenCalledTimes(1);

        await page.getByText('Banana').click();
        await flush();
        expect(document.querySelector<HTMLTextAreaElement>('[name="fruit"]')?.value).toBe('banana');
    });

    it('opens on focus with the input appearance', async () => {
        render(ComboboxFixture, {
            appearance: 'input'
        });
        await flush();

        page.getByPlaceholder('Search fruits').element().focus();
        await flush();
        await expect.element(page.getByText('Apple')).toBeVisible();
    });

    it('stays closed while the trigger is disabled', async () => {
        render(ComboboxFixture, {
            disabled: true
        });
        await flush();

        await page.getByPlaceholder('Search fruits').click({
            force: true
        });
        await flush();
        await expect.element(page.getByText('Apple')).not.toBeVisible();
    });
});

describe('Combobox -- item activation', () => {
    it('fires the item callback on click', async () => {
        const onBanana = vi.fn();
        render(ComboboxFixture, { onBanana });
        await flush();
        await openCombobox();

        await page.getByText('Banana').click();
        await flush();
        expect(onBanana).toHaveBeenCalledTimes(1);
    });

    it('keeps the filtered results visible during the close animation after Enter', async () => {
        render(ComboboxFixture, {});
        await flush();
        await openCombobox();

        await page.getByPlaceholder('Search fruits').fill('cherry');
        expectOptionToBeFilteredOut('apple');
        await userEvent.keyboard('{Enter}');
        await tick();

        expectOptionToBeFilteredOut('apple');
    });

    it('reopens immediately after selecting with Enter', async () => {
        render(ComboboxFixture, {});
        await flush();
        await openCombobox();

        await page.getByPlaceholder('Search fruits').fill('cherry');
        await userEvent.keyboard('{Enter}');
        await page.getByTestId('combobox-trigger').click();
        await new Promise((r) => setTimeout(r, 200));

        await expect.element(page.getByPlaceholder('Search fruits')).toBeInTheDocument();
        await expect.element(page.getByText('Apple')).toBeInTheDocument();
    });

    it('reopens immediately after selecting with a click', async () => {
        render(ComboboxFixture, {});
        await flush();
        await openCombobox();

        await page.getByText('Cherry').click();
        await expect.poll(() => document.body.style.overflow).not.toBe('hidden');
        expect(page.getByTestId('combobox-trigger').element()).not.toHaveClass(
            'pointer-events-none'
        );
        await page.getByTestId('combobox-trigger').click();
        await new Promise((r) => setTimeout(r, 200));

        await expect.element(page.getByPlaceholder('Search fruits')).toBeInTheDocument();
        await expect.element(page.getByText('Apple')).toBeInTheDocument();
    });
});

describe('Combobox -- search input', () => {
    it('uses a traveling highlight in the default docs example', async () => {
        render(BasicComboboxExample, {});
        await flush();

        await page.getByPlaceholder('Select a language').click();
        await flush();

        const spanish = page.getByText('Spanish');
        await expectHighlightToMatchOption(spanish);

        expect(document.querySelectorAll('.mielui-item-highlight')).toHaveLength(1);
    });

    it('focuses the search input when open', async () => {
        render(ComboboxFixture, {});
        await flush();
        await openCombobox();
        await new Promise((r) => setTimeout(r, 50));

        const search = document.querySelector('input[placeholder="Search fruits"]');
        expect(document.activeElement).toBe(search);
        expect(document.querySelectorAll('[role="combobox"]')).toHaveLength(1);
    });

    it('updates state.searchContent as user types', async () => {
        render(ComboboxFixture, {});
        await flush();
        await openCombobox();
        await new Promise((r) => setTimeout(r, 50));

        const search = document.querySelector(
            'input[placeholder="Search fruits"]'
        ) as HTMLInputElement;
        search.focus();
        await userEvent.type(search, 'app');
        await flush();

        expect(search.value).toBe('app');
    });

    it('matches one-character queries and shows an empty state when none match', async () => {
        render(ComboboxFixture, {});
        await flush();
        await openCombobox();

        const search = page.getByPlaceholder('Search fruits');
        await search.fill('h');
        await flush();
        await expect.element(page.getByText('Cherry')).toBeVisible();

        await search.fill('z');
        await flush();
        await expect.element(page.getByText('No results found')).toBeVisible();
    });

    it('collapses options removed by filtering without motion', async () => {
        render(ComboboxFixture, {});
        await flush();
        await openCombobox();

        const appleRow = page
            .getByText('Apple')
            .element()
            .closest<HTMLElement>('[data-ui="combobox-result"]');
        expect(appleRow).not.toBeNull();

        const search = page.getByPlaceholder('Search fruits').element() as HTMLInputElement;
        search.value = 'cherry';
        search.dispatchEvent(new InputEvent('input', { bubbles: true, data: 'cherry' }));
        await tick();
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

        expect(appleRow?.isConnected).toBe(true);
        expect(appleRow).toHaveAttribute('data-visible', 'false');
        expect(appleRow).toHaveAttribute('inert');
        const transitions = (appleRow?.getAnimations() ?? []).filter(
            (animation) => animation instanceof CSSTransition
        );
        expect(transitions).toHaveLength(0);
        expect(appleRow?.getBoundingClientRect().height).toBe(0);
        await expect.element(page.getByText('Cherry')).toBeVisible();
    });

    it('moves the active option with Arrow keys before Enter selects it', async () => {
        const onBanana = vi.fn();
        render(ComboboxFixture, { onBanana });
        await flush();
        await openCombobox();
        expect(document.querySelector('[data-collection-active="true"]')).toHaveTextContent(
            'Apple'
        );
        await userEvent.keyboard('{ArrowDown}');
        expect(document.querySelector('[data-collection-active="true"]')).toHaveTextContent(
            'Banana'
        );
        await userEvent.keyboard('{Enter}');
        await flush();
        expect(onBanana).toHaveBeenCalledTimes(1);
    });

    it('moves the active highlight to the hovered option', async () => {
        render(ComboboxFixture, {});
        await flush();
        await openCombobox();

        await page.getByPlaceholder('Search fruits').fill('a');
        await flush();

        const banana = page.getByText('Banana');
        await expectHighlightToMatchOption(banana);

        expect(document.querySelector('[data-collection-active="true"]')).toHaveTextContent(
            'Banana'
        );
    });
});

describe('Combobox -- menu search', () => {
    it('keeps the trigger select-like and moves search into the menu', async () => {
        render(ComboboxFixture, { searchPlacement: 'menu' });
        await flush();

        const trigger = page.getByRole('button', { name: 'Search fruits' });
        await expect.element(trigger).toBeVisible();
        expect(trigger.element().tagName).toBe('BUTTON');
        await openCombobox();

        const search = page.getByPlaceholder('Search…');
        await expect.element(search).toBeInTheDocument();
        expect(document.activeElement).toBe(search.element());

        const searchField = search.element().closest<HTMLElement>('[data-ui="combobox-search"]');
        expect(searchField).not.toBeNull();
        expect(searchField).toHaveAttribute('data-variant', 'secondary');
        expect(searchField).toHaveClass(
            'h-[calc(var(--size-control-sm)+var(--spacing))]',
            'border-b-[length:var(--border-size)]',
            'border-border'
        );
        expect(searchField?.parentElement?.firstElementChild).toBe(searchField);
        const searchFieldStyles = getComputedStyle(searchField as HTMLElement);
        expect([
            searchFieldStyles.borderTopWidth,
            searchFieldStyles.borderRightWidth,
            searchFieldStyles.borderBottomWidth,
            searchFieldStyles.borderLeftWidth
        ]).toEqual(['0px', '0px', '1px', '0px']);
        expect([
            searchFieldStyles.borderTopLeftRadius,
            searchFieldStyles.borderTopRightRadius,
            searchFieldStyles.borderBottomRightRadius,
            searchFieldStyles.borderBottomLeftRadius
        ]).toEqual(['0px', '0px', '0px', '0px']);
        expect(searchFieldStyles.backgroundColor).toBe('rgba(0, 0, 0, 0)');
        const triggerFrame = trigger.element().closest('[data-ui="combobox-trigger"]');
        if (!triggerFrame) {
            throw new Error('Missing combobox trigger frame');
        }
        expect(Number.parseFloat(searchFieldStyles.height)).toBeLessThan(
            Number.parseFloat(getComputedStyle(triggerFrame).height)
        );
        expect(searchFieldStyles.boxShadow).toBe('none');

        await search.fill('cherry');
        await flush();

        expectOptionToBeFilteredOut('apple');
        await expect.element(page.getByText('Cherry')).toBeVisible();
    });

    it('moves the active highlight to the hovered option', async () => {
        render(ComboboxFixture, { searchPlacement: 'menu' });
        await flush();
        await openCombobox();

        const banana = page.getByText('Banana');
        await expectHighlightToMatchOption(banana);

        expect(document.querySelector('[data-collection-active="true"]')).toHaveTextContent(
            'Banana'
        );
    });
});

describe('Combobox -- fixed queries', () => {
    function visibleValues() {
        return Array.from(
            document.querySelectorAll<HTMLElement>(
                '[data-ui="combobox-result"][data-visible="true"]'
            )
        ).map((row) => row.querySelector<HTMLElement>('[data-value]')?.dataset.value);
    }

    function highlightedValue() {
        return document.querySelector<HTMLElement>('[data-ui="combobox-result"] [data-highlighted]')
            ?.dataset.value;
    }

    async function search(query: string) {
        await page.getByTestId('combobox-trigger').click();
        await flush();
        await page.getByPlaceholder('Search fruits').fill(query);
        await flush();
    }

    it('keeps written order and highlights the exact name over an earlier match', async () => {
        render(ComboboxRankFixture, {});
        await flush();
        await search('grape');

        expect(visibleValues()).toEqual(['grapefruit', 'grape']);
        await expect.poll(highlightedValue).toBe('grape');
    });

    it('hides every item and shows the empty state for a miss', async () => {
        render(ComboboxRankFixture, {});
        await flush();
        await search('zzz');

        expect(visibleValues()).toEqual([]);
        expect(highlightedValue()).toBeUndefined();
        await expect.element(page.getByText('No results found')).toBeVisible();
    });
});
