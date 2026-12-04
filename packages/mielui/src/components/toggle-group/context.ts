import { createContext } from '@mielui/svelte/utils';
import type { ToggleGroupSize } from '.';

export type ToggleGroupContext = {
    readonly size: ToggleGroupSize;
    readonly type: 'single' | 'multiple';
};

const { set: setToggleGroupContext, get: getToggleGroupContext } =
    createContext<ToggleGroupContext>('toggle-group');

export { getToggleGroupContext, setToggleGroupContext };
