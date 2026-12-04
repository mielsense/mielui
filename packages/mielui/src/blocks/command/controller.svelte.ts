import type { ListFilter } from '@ui-sdk/svelte/command';
import { untrack } from 'svelte';
import type { CommandItem, CommandState } from '.';
import { DEFAULT_COMMAND_SEARCH_THRESHOLD, rankCommandItems, scoreCommandMatches } from './search';

type SearchOptions = {
    readonly threshold: number;
};

export function createCommandController(id: string) {
    const state: CommandState = $state({
        id,
        items: [],
        get results(): CommandItem[] {
            return results;
        },
        searchContent: '',
        activeId: undefined
    });
    let search = $state.raw<SearchOptions | undefined>();
    let previousQuery = '';

    const threshold = $derived(search?.threshold ?? DEFAULT_COMMAND_SEARCH_THRESHOLD);
    const query = $derived(state.searchContent.trim());
    const ranked = $derived(rankCommandItems(state.items, query, threshold));
    const results: CommandItem[] = $derived(ranked.map((match) => match.item));
    const scores = $derived(scoreCommandMatches(ranked));
    const navigable = $derived.by(() => {
        if (query === '') {
            return state.items.filter((item) => !item.disabled);
        }
        const matches = new Set(results.map((item) => item.id));
        return state.items.filter((item) => !item.disabled && matches.has(item.id));
    });

    const filter: ListFilter<string> = $derived.by(() => {
        const searchable = state.items.map((item) => {
            return {
                id: item.id,
                name: item.name
            };
        });
        const limit = threshold;
        const current = {
            query,
            scores
        };
        let other: { query: string; scores: Map<string, number> } | undefined;

        return (item, text) => {
            const trimmed = text.trim();
            if (trimmed === current.query) {
                return current.scores.get(item.value) ?? 0;
            }
            if (other?.query !== trimmed) {
                other = {
                    query: trimmed,
                    scores: scoreCommandMatches(rankCommandItems(searchable, trimmed, limit))
                };
            }

            return other.scores.get(item.value) ?? 0;
        };
    });

    function reconcile(matches: CommandItem[], activeId: string | undefined) {
        const enabled = matches.filter((item) => !item.disabled);
        const queryChanged = query !== previousQuery;
        previousQuery = query;
        if (queryChanged || !enabled.some((item) => item.id === activeId)) {
            state.activeId = enabled[0]?.id;
        }
    }

    $effect(() => {
        const matches = results;
        const activeId = state.activeId;
        untrack(() => {
            reconcile(matches, activeId);
        });
    });

    return {
        state,
        get filter() {
            return filter;
        },
        attachSearch(options: SearchOptions) {
            search = options;
            return () => {
                if (search === options) {
                    search = undefined;
                }
            };
        },
        /** Items eligible for keyboard navigation, in rendered order: the active result set minus disabled rows. */
        get navigable() {
            return navigable;
        },
        reset() {
            state.searchContent = '';
            state.activeId = navigable[0]?.id;
        },
        register(item: CommandItem) {
            state.items.push(item);
            return () => {
                const index = state.items.findIndex((candidate) => candidate.id === item.id);
                if (index !== -1) {
                    state.items.splice(index, 1);
                }
            };
        }
    };
}
