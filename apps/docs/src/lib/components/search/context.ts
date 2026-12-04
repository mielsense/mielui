import { createContext } from 'svelte';

export type SearchController = {
    open: boolean;
    mounted: boolean;
};

export const [getSearch, setSearch] = createContext<SearchController>();
