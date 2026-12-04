import { createContext } from '@mielui/svelte/utils';

export type ToolbarContext = {
    readonly orientation: 'horizontal' | 'vertical';
    readonly variant: 'default' | 'depth';
};

const { set: setToolbarContext, find: findToolbarContext } =
    createContext<ToolbarContext>('toolbar');

const defaultToolbarContext: ToolbarContext = {
    orientation: 'horizontal',
    variant: 'default'
};

function readToolbarContext(): ToolbarContext {
    return findToolbarContext() ?? defaultToolbarContext;
}

export { defaultToolbarContext, findToolbarContext, readToolbarContext, setToolbarContext };
