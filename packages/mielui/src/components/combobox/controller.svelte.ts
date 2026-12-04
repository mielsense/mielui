import type { ComboboxController, ListItem } from '@ui-sdk/svelte/combobox';
import Fuse from 'fuse.js/basic';
import { tick } from 'svelte';
import { SvelteSet } from 'svelte/reactivity';
import type { Placement } from '../popover';
import type { ComboboxItem, ComboboxState } from '.';

export type RegisteredComboboxItem = ComboboxItem & {
    readonly disabled: boolean;
};

type ComboboxEntry = {
    value: string;
    label: string;
    disabled: boolean;
    item: RegisteredComboboxItem;
};

type ComboboxContentSettings = {
    readonly allowClickOutside: boolean;
    readonly lockScroll: boolean;
};

type ComboboxTriggerSettings = {
    readonly searchPlacement: 'trigger' | 'menu';
    readonly threshold: number;
    readonly appearance: 'button' | 'input';
    readonly disabled: boolean;
    readonly name: string | undefined;
    readonly onopen: (() => void) | undefined;
};

type ControllerOptions = {
    value: string | string[] | undefined;
    readonly multiple: boolean;
    readonly open: boolean;
    readonly placement: Placement;
    readonly primitive: ComboboxController<string, boolean>;
};

export function createComboboxController(options: ControllerOptions) {
    const items = new SvelteSet<RegisteredComboboxItem>();
    let query = $state('');
    let activeValue = $state<string | undefined>();
    let anchor = $state<HTMLElement | null>(null);
    let trigger = $state<HTMLElement | null>(null);
    let input = $state<HTMLInputElement | null>(null);
    let content = $state<ComboboxContentSettings>({
        allowClickOutside: true,
        lockScroll: true
    });
    let triggerSettings = $state.raw<ComboboxTriggerSettings>({
        searchPlacement: 'trigger',
        threshold: 0.28,
        appearance: 'button',
        disabled: false,
        name: undefined,
        onopen: undefined
    });
    let lastFilter:
        | {
              index: Fuse<ComboboxEntry>;
              text: string;
              scores: Map<string, number>;
          }
        | undefined;
    let returnFocus = true;

    const searchPlacement = $derived(triggerSettings.searchPlacement);
    const appearance = $derived(triggerSettings.appearance);
    const threshold = $derived(triggerSettings.threshold);
    const entries = $derived(
        Array.from(items).map(
            (item): ComboboxEntry => ({
                value: item.value,
                label: item.label,
                disabled: item.disabled,
                item
            })
        )
    );
    const entriesByValue = $derived(new Map(entries.map((entry) => [entry.value, entry])));
    const selectedValues = $derived.by(() => {
        const value = options.value;
        return Array.isArray(value) ? value : value ? [value] : [];
    });
    const selectedValueSet = $derived(new Set(selectedValues));
    const selectionLabel = $derived(selectedValues.map(labelOf).join(', '));
    const selected = $derived.by(() => {
        const value = selectedValues[0];
        if (value === undefined) {
            return undefined;
        }
        return (
            entriesByValue.get(value)?.item ?? {
                id: '',
                value,
                label: value,
                ref: undefined
            }
        );
    });
    const fuse = $derived(
        new Fuse(entries, {
            keys: ['value', 'label'],
            threshold,
            ignoreLocation: true,
            includeScore: true,
            minMatchCharLength: 1
        })
    );
    const ranking = $derived(query ? rank(query) : undefined);
    const results = $derived(
        new Set<ComboboxItem>(
            ranking
                ? ranking.matches.map((entry) => entry.item)
                : entries.map((entry) => entry.item)
        )
    );
    const bestMatch = $derived(ranking?.matches.find((entry) => !entry.disabled)?.value);

    function rank(text: string) {
        const found = fuse.search(text);
        const scores = new Map(
            found.map((result) => [result.item.value, 1 - (result.score ?? 0)] as const)
        );

        return {
            scores,
            matches: found.map((result) => result.item)
        };
    }

    function labelOf(value: string) {
        return entriesByValue.get(value)?.label ?? value;
    }

    function filter(item: ListItem<string>, text: string) {
        if (!text) {
            return true;
        }
        return scoresFor(text).get(item.value) ?? 0;
    }

    function scoresFor(text: string) {
        if (text === query && ranking) {
            return ranking.scores;
        }
        if (lastFilter?.text !== text || lastFilter.index !== fuse) {
            lastFilter = {
                index: fuse,
                text,
                scores: rank(text).scores
            };
        }

        return lastFilter.scores;
    }

    function setOpen(next: boolean) {
        options.primitive.setOpen(next);
    }

    function prepareOpen(byTyping: boolean) {
        triggerSettings.onopen?.();
        returnFocus = true;
        if (byTyping) {
            return;
        }
        query =
            !options.multiple && appearance === 'input' && searchPlacement === 'trigger'
                ? (selected?.label ?? '')
                : '';
        void tick().then(() => {
            if (!options.open) {
                return;
            }
            input?.focus({ preventScroll: true });
            if (searchPlacement === 'trigger') {
                input?.select();
            }
        });
    }

    function finishClose() {
        if (returnFocus && searchPlacement === 'menu') {
            trigger?.focus({ preventScroll: true });
        }
    }

    function commitValue(value: string) {
        options.value = value;
        entriesByValue.get(value)?.item.callback?.();
    }

    function commitValues(next: string[]) {
        const nextValues = new Set(next);
        const changed = entries.filter((entry) => {
            return nextValues.has(entry.value) !== selectedValueSet.has(entry.value);
        });
        options.value = [...nextValues];
        for (const entry of changed) {
            entry.item.callback?.();
        }
    }

    const state: ComboboxState = {
        get open() {
            return options.open;
        },
        set open(value) {
            setOpen(value);
        },
        get items() {
            return items;
        },
        get results() {
            return results;
        },
        get searchContent() {
            return query;
        },
        set searchContent(value) {
            query = value;
        },
        get searchPlacement() {
            return searchPlacement;
        },
        get threshold() {
            return threshold;
        },
        get appearance() {
            return appearance;
        },
        get activeValue() {
            return activeValue;
        },
        set activeValue(value) {
            activeValue = value;
        },
        get selected() {
            return selected;
        }
    };

    return {
        state,
        get selectionLabel() {
            return selectionLabel;
        },
        get query() {
            return query;
        },
        set query(value: string) {
            query = value;
        },
        get displayQuery() {
            return options.open ? query : selectionLabel;
        },
        get bestMatch() {
            return bestMatch;
        },
        get disabled() {
            return triggerSettings.disabled;
        },
        get name() {
            return triggerSettings.name;
        },
        get anchor() {
            return anchor;
        },
        set anchor(value: HTMLElement | null) {
            anchor = value;
        },
        get trigger() {
            return trigger;
        },
        set trigger(value: HTMLElement | null) {
            trigger = value;
        },
        get input() {
            return input;
        },
        set input(value: HTMLInputElement | null) {
            input = value;
        },
        get content() {
            return content;
        },
        set content(value: ComboboxContentSettings) {
            content = value;
        },
        get placement() {
            return options.placement;
        },
        set triggerSettings(value: ComboboxTriggerSettings) {
            triggerSettings = value;
        },
        matches(value: string) {
            return !ranking || ranking.scores.has(value);
        },
        register(item: RegisteredComboboxItem) {
            items.add(item);
            return () => {
                items.delete(item);
            };
        },
        keepFocus() {
            returnFocus = false;
        },
        labelOf,
        filter,
        setOpen,
        prepareOpen,
        finishClose,
        commitValue,
        commitValues
    };
}
