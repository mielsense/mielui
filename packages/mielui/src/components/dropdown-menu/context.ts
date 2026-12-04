import { createContext } from '@mielui/svelte/utils';
import type { PopoverContentSettings } from '../popover/context';

export type DropdownMenuContext = {
    beforeOpen?: () => void;
    content: PopoverContentSettings;
};

export type DropdownMenuSubContext = {
    beforeOpen?: () => void;
};

const { set: setDropdownMenuContext, get: getDropdownMenuContext } =
    createContext<DropdownMenuContext>('dropdown-menu');

const { set: setDropdownMenuSubContext, get: getDropdownMenuSubContext } =
    createContext<DropdownMenuSubContext>('dropdown-menu-sub');

export {
    getDropdownMenuContext,
    getDropdownMenuSubContext,
    setDropdownMenuContext,
    setDropdownMenuSubContext
};
