import type { DefaultProps } from '@mielui/svelte/utils';
import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';
import Toolbar from './toolbar.svelte';

export type ToolbarProps = DefaultProps & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'role'>;

export { default as Button } from './toolbar-button.svelte';
export { default as Group } from './toolbar-group.svelte';
export { default as Item } from './toolbar-item.svelte';
export { default as Link } from './toolbar-link.svelte';
export { default as Root } from './toolbar-root.svelte';
export { default as Separator } from './toolbar-separator.svelte';
export { Toolbar };
export type ToolbarRootProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'role'> & {
    /** Which arrow keys move between items: left and right, or up and down. */
    orientation?: 'horizontal' | 'vertical';
    /** Whether arrow keys wrap from the last item to the first. */
    loop?: boolean;
    /** `depth` gives the toolbar raised keys and a floating shell. */
    variant?: 'default' | 'depth';
    /** Bindable reference to the DOM element. */
    element?: HTMLDivElement | null;
    /** Content rendered inside. */
    children?: Snippet;
};
export type ToolbarButtonProps = Omit<HTMLButtonAttributes, 'children' | 'disabled'> & {
    /** Prevents interaction and dims the control. */
    disabled?: boolean | null;
    /** Bindable reference to the DOM element. */
    element?: HTMLButtonElement | null;
    /** Content rendered inside. */
    children?: Snippet;
    /**
     * Renders another trigger, such as `DropdownMenu.Trigger` or `Select.Trigger`, as this
     * toolbar item. Spread `props` onto it so it joins the toolbar's arrow-key focus.
     */
    render?: Snippet<[{ props: Record<string, unknown> }]>;
};
export type ToolbarLinkProps = Omit<HTMLAnchorAttributes, 'children'> & {
    /** Bindable reference to the DOM element. */
    element?: HTMLAnchorElement | null;
    /** Content rendered inside. */
    children?: Snippet;
};
export type ToolbarGroupProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    /** Prevents interaction with every item in the group. */
    disabled?: boolean;
    /** Content rendered inside. */
    children?: Snippet;
} & (
        | {
              /** `single` keeps one value. `multiple` allows several and makes `value` an array. */
              type: 'single';
              /** Selected tool, or an array in multiple mode. Bindable. */
              value?: string;
              /** Called with the new value when it changes. */
              onValueChange?: (value: string) => void;
          }
        | {
              /** `single` keeps one value. `multiple` allows several and makes `value` an array. */
              type: 'multiple';
              /** Selected tool, or an array in multiple mode. Bindable. */
              value?: string[];
              /** Called with the new value when it changes. */
              onValueChange?: (value: string[]) => void;
          }
    ) & {
        /** Bindable reference to the DOM element. */
        element?: HTMLDivElement | null;
    };
export type ToolbarItemProps = Omit<HTMLButtonAttributes, 'children' | 'value' | 'disabled'> & {
    /** Value this item selects in its group. */
    value: string;
    /** Prevents interaction and dims the control. */
    disabled?: boolean | null;
    /** Bindable reference to the DOM element. */
    element?: HTMLButtonElement | null;
    /** Content rendered inside, with whether the item is pressed. */
    children?: Snippet<[{ pressed: boolean }]>;
};
