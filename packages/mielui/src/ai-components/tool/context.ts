import { createContext } from '@mielui/svelte/utils';
import type { ToolLabels, ToolState, ToolVariant } from '.';

export type ToolContext = {
    readonly id: string;
    get open(): boolean;
    set open(value: boolean);
    readonly name: string;
    readonly duration: string | undefined;
    readonly state: ToolState;
    readonly variant: ToolVariant;
    registerContent: () => () => void;
    transitionStart: (open: boolean) => number;
    transitionComplete: (open: boolean, revision: number) => void;
};

const { set: setToolContext, get: getToolContext } = createContext<ToolContext>('tool');

const { set: setToolLabels, find: findToolLabels } =
    createContext<() => ToolLabels | undefined>('tool-labels');

export { findToolLabels, getToolContext, setToolContext, setToolLabels };
