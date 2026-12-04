import type { Snippet } from 'svelte';
import type { HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';

export { default as Body } from './drawer-body.svelte';
export { default as Close } from './drawer-close.svelte';
export { default as Content } from './drawer-content.svelte';
export { default as Description } from './drawer-description.svelte';
export { default as Footer } from './drawer-footer.svelte';
export { default as Handle } from './drawer-handle.svelte';
export { default as Header } from './drawer-header.svelte';
export { default as Overlay } from './drawer-overlay.svelte';
export { default as Root } from './drawer-root.svelte';
export { default as Title } from './drawer-title.svelte';
export { default as Trigger } from './drawer-trigger.svelte';

export type DrawerProps = {
    /** Content rendered inside. */
    children?: Snippet;
    /** Whether it is open. Bind it to control the state from outside. */
    open?: boolean;
    /** Called with the new state whenever it opens or closes. */
    onOpenChange?: (open: boolean) => void;
    /** Viewport edge the drawer slides in from. Defaults to `bottom`. */
    side?: 'top' | 'right' | 'bottom' | 'left';
    /**
     * Lets Escape, an outside press, and a swipe close the drawer. Set false to close it only
     * with Close or `open`.
     */
    dismissible?: boolean;
};
export type DrawerTriggerProps = Omit<HTMLButtonAttributes, 'children' | 'id'> & {
    /** Content rendered inside. */
    children?: Snippet;
    /** Bindable reference to the DOM element. */
    element?: HTMLButtonElement | null;
};
export type DrawerCloseProps = Omit<HTMLButtonAttributes, 'children'> & {
    /** Content rendered inside. */
    children?: Snippet;
    /** Bindable reference to the DOM element. */
    element?: HTMLButtonElement | null;
};
export type DrawerTitleProps = Omit<HTMLAttributes<HTMLHeadingElement>, 'children'> & {
    /** Content rendered inside. */
    children?: Snippet;
    /** Bindable reference to the DOM element. */
    element?: HTMLHeadingElement | null;
};
export type DrawerDescriptionProps = Omit<HTMLAttributes<HTMLParagraphElement>, 'children'> & {
    /** Content rendered inside. */
    children?: Snippet;
    /** Bindable reference to the DOM element. */
    element?: HTMLParagraphElement | null;
};
export type DrawerContentProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    /** Content rendered inside. */
    children?: Snippet;
    /** Surface treatment. Omit it to inherit `--mielui-surface` from the theme. */
    surface?: 'solid' | 'glass';
    /** Bindable reference to the DOM element. */
    element?: HTMLDivElement | null;
};
export type DrawerOverlayProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    /** Content rendered inside. */
    children?: Snippet;
    /** Bindable reference to the DOM element. */
    element?: HTMLDivElement | null;
};
export type DrawerHandleProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    /** Content rendered inside. */
    children?: Snippet;
    /** Bindable reference to the DOM element. */
    element?: HTMLDivElement | null;
};
type DrawerRegionProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    /** Content rendered inside. */
    children?: Snippet;
    /** Bindable reference to the DOM element. */
    element?: HTMLDivElement | null;
};
export type DrawerHeaderProps = DrawerRegionProps;
export type DrawerBodyProps = DrawerRegionProps;
export type DrawerFooterProps = DrawerRegionProps;
