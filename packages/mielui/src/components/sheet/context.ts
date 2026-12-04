import { createContext } from '@mielui/svelte/utils';
import type { Snippet } from 'svelte';
import type { SheetLabels, SheetState } from '.';

export type SheetDismissal = {
    readonly allowClickOutside: boolean;
};

export type SheetContext = {
    readonly labels?: SheetLabels;
    dismissal: SheetDismissal;
    footer?: Snippet;
    state: SheetState;
};

const { set: setSheetContext, get: getSheetContext } = createContext<SheetContext>('sheet');

export { getSheetContext, setSheetContext };
