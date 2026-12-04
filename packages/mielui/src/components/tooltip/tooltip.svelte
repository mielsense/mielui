<script lang="ts">
    import { Tooltip as TooltipPrimitive } from '@ui-sdk/svelte/tooltip';
    import type { TooltipProps } from '.';
    import {
        findTooltipProviderContext,
        setTooltipContext,
        type TooltipContext,
        type TooltipPayload
    } from './context';

    let { children, delay = 500, closeDelay = 100, placement = 'top' }: TooltipProps = $props();

    const provider = findTooltipProviderContext();

    const context: TooltipContext = $state({
        get placement() {
            return placement;
        },
        get shared() {
            return context.trigger.showOnClick ? undefined : provider;
        },
        get payload() {
            return payload;
        },
        trigger: {
            showOnClick: false
        },
        content: {
            content: undefined,
            text: '',
            rich: false,
            className: ''
        }
    });
    setTooltipContext(context);

    const payload: TooltipPayload = {
        get content() {
            return context.content.content;
        },
        get text() {
            return context.content.text;
        },
        get rich() {
            return context.content.rich;
        },
        get className() {
            return context.content.className;
        },
        get side() {
            return placement;
        }
    };
</script>

<TooltipPrimitive {delay} {closeDelay} toggleable={context.trigger.showOnClick}>
    {@render children?.()}
</TooltipPrimitive>
