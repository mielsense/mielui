import { createContext } from '@mielui/svelte/utils';
import type { TooltipController } from '@ui-sdk/svelte/tooltip';
import type { Snippet } from 'svelte';
import type { TooltipPlacement } from '.';

export type TooltipPayload = {
    readonly content: Snippet | undefined;
    readonly text: string;
    readonly rich: boolean;
    readonly className: string;
    readonly side: TooltipPlacement;
};

export type TooltipTriggerSettings = {
    readonly showOnClick: boolean;
};

export type TooltipProviderContext = {
    readonly controller: TooltipController<TooltipPayload>;
};

export type TooltipContext = {
    readonly placement: TooltipPlacement;
    readonly shared: TooltipProviderContext | undefined;
    readonly payload: TooltipPayload;
    trigger: TooltipTriggerSettings;
    content: Omit<TooltipPayload, 'side'>;
};

const { set: setTooltipContext, get: getTooltipContext } = createContext<TooltipContext>('tooltip');

const { set: setTooltipProviderContext, find: findTooltipProviderContext } =
    createContext<TooltipProviderContext>('tooltip-provider');

export {
    findTooltipProviderContext,
    getTooltipContext,
    setTooltipContext,
    setTooltipProviderContext
};
