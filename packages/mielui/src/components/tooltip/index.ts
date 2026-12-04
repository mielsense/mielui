import type { DefaultProps } from '@mielui/svelte/utils';
import type { Snippet } from 'svelte';
import type { ButtonOnlyProps } from '../_internal/button-attributes';
import Root from './tooltip.svelte';
import Content from './tooltip-content.svelte';
import Provider from './tooltip-provider.svelte';
import Trigger from './tooltip-trigger.svelte';

export type TooltipPlacement = 'top' | 'left' | 'bottom' | 'right';

export type TooltipProps = {
    /**
     * Milliseconds the pointer rests on the trigger before the tooltip opens.
     * Keyboard focus opens it at once, and a neighbour opens at once while one is showing.
     * Inside a `Tooltip.Provider`, the Provider's delay applies instead.
     */
    delay?: number;
    /**
     * Milliseconds after the pointer leaves before it closes. Inside a `Tooltip.Provider`, the
     * Provider's close delay applies instead.
     */
    closeDelay?: number;
    /** Side of the trigger the tooltip opens on. */
    placement?: TooltipPlacement;
    /** Content rendered inside. */
    children?: Snippet;
};

export type TooltipTriggerProps = Omit<ButtonOnlyProps, 'id'> & {
    /**
     * Pressing the trigger also opens and closes the tooltip, for touch screens. The tooltip
     * stays its own, even inside a `Tooltip.Provider`.
     */
    showOnClick?: boolean;
    /**
     * Renders another element instead of the Button, such as `DropdownMenu.Trigger` or a link.
     * Spread `props` on it so it opens the tooltip too. The Button appearance props and `element`
     * do not apply; bind the element on what you render.
     */
    render?: Snippet<
        [
            {
                props: Record<string, unknown>;
            }
        ]
    >;
};

export type TooltipContentProps = DefaultProps & {
    /** Surface treatment. Omit it to inherit `--mielui-surface` from the theme. */
    surface?: 'solid' | 'glass';
    /** Shows the content's markup in the bubble instead of its plain text. */
    rich?: boolean;
};

export type TooltipProviderProps = {
    /**
     * Milliseconds the pointer rests on a trigger inside the Provider before its tooltip opens.
     */
    delay?: number;
    /** Milliseconds after the pointer leaves a trigger inside the Provider before it closes. */
    closeDelay?: number;
    /** Content rendered inside. */
    children?: Snippet;
};

export { Content, Provider, Root, Trigger };
