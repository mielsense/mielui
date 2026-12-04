import { createContext } from '@mielui/svelte/utils';

export type ContextMenuContext = {
    readonly checkedItems: Map<string, boolean>;
};

const { set: setContextMenuContext, get: getContextMenuContext } =
    createContext<ContextMenuContext>('context-menu');

export { getContextMenuContext, setContextMenuContext };
