import type { Snippet } from 'svelte';
import type { HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';
import ReorderList from './reorder-list.svelte';
import Content from './reorder-list-content.svelte';
import Handle from './reorder-list-handle.svelte';
import Item from './reorder-list-item.svelte';

/**
 * Screen reader instructions and announcements. Every key is optional and English is the fallback.
 * `item` is the name from `getLabel`, and `position` starts at 1.
 */
export type ReorderListLabels = {
    /** Description of each handle, explaining pointer and keyboard reordering. */
    hint?: string;
    /** Announced when the keyboard grabs a row. */
    grabbed?: (item: string, position: number, total: number) => string;
    /** Announced after each move while a row is grabbed. */
    moved?: (item: string, position: number, total: number) => string;
    /** Announced when a row is dropped. */
    dropped?: (item: string, position: number) => string;
    /** Announced when Escape restores the original order. */
    cancelled?: string;
    /** Announced when the items change during a move and the move is cancelled. */
    cancelledByChange?: string;
};

export type ReorderListProps<T> = {
    /**
     * Overrides the built-in text and accessible names. Every key is optional and English is the
     * fallback.
     */
    labels?: ReorderListLabels;
    /** Items in their current order. Bindable. */
    items: T[];
    /** Returns a stable id for an item. */
    getId: (item: T) => string;
    /** Returns the name announced for an item. */
    getLabel: (item: T) => string;
    /** Renders an item's content beside the default handle. */
    children?: Snippet<[T]>;
    /** Replaces the default row. Compose `Item`, `Handle`, and `Content` inside it. */
    row?: Snippet<[T]>;
    /** Accessible name of the list. */
    label: string;
    /** Prevents interaction and dims the control. */
    disabled?: boolean;
    /** Called with the new order on every move. */
    onReorder?: (items: T[]) => void;
    /** Called once when a move is dropped or confirmed. */
    onCommit?: (items: T[]) => void;
    /** Classes added to the element. */
    class?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export type ReorderListItemProps = HTMLAttributes<HTMLDivElement> & {
    /** The item's id from `getId`. It is not applied as the element's DOM id. */
    id: string;
    /** Name of the item, used as the handle's accessible name. */
    label: string;
};
export type ReorderListHandleProps = Omit<HTMLButtonAttributes, 'type'>;
export type ReorderListContentProps = HTMLAttributes<HTMLDivElement>;
export { Content, Handle, Item, ReorderList, ReorderList as Root };
export default ReorderList;
