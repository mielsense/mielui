import { createContext } from '@mielui/svelte/utils';
import type { Placement } from '.';

export type PopoverContentSettings = {
    readonly allowClickOutside: boolean;
    readonly focusTrap: boolean;
    readonly lockScroll: boolean;
};

export type PopoverContext = {
    readonly open: boolean;
    readonly placement: Placement;
    content: PopoverContentSettings;
};

const { set: setPopoverContext, get: getPopoverContext } = createContext<PopoverContext>('popover');

export { getPopoverContext, setPopoverContext };
