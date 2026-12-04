import { createContext } from '@mielui/svelte/utils';
import type { Snippet } from 'svelte';
import type { DialogFooterProps, DialogLabels, DialogState } from '.';

export type DialogFooterSlot = {
    children?: Snippet;
    className?: string;
    rest: Omit<DialogFooterProps, 'class' | 'children'>;
};

export type DialogRole = 'dialog' | 'alertdialog';

export type DialogDismissal = {
    readonly allowClickOutside: boolean;
    readonly allowEscape: boolean;
};

export type DialogContext = {
    readonly role: DialogRole;
    readonly labels?: DialogLabels;
    motion?: 'none';
    state: DialogState;
    dismissal: DialogDismissal;
    headerSlot: DialogFooterSlot | undefined;
    footerSlot: DialogFooterSlot | undefined;
};

const { set: setDialogContext, get: getDialogContext } = createContext<DialogContext>('dialog');
const { set: setDialogRole, find: findDialogRole } = createContext<DialogRole>('dialog-role');

export { findDialogRole, getDialogContext, setDialogContext, setDialogRole };
