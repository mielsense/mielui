import { createContext } from '@mielui/svelte/utils';
import type { Snippet } from 'svelte';

export type DrawerContext = {
    footer: Snippet | undefined;
};

const { set: setDrawerContext, get: getDrawerContext } = createContext<DrawerContext>('drawer');

export { getDrawerContext, setDrawerContext };
