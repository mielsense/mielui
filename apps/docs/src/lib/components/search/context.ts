import { createContext } from 'svelte';

export type SearchController = {
    open: boolean;
};

export const [getSearch, setSearch] = createContext<SearchController>();
