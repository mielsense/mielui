<script lang="ts">
    import {
        createTooltipController,
        TooltipContent,
        Tooltip as TooltipPrimitive
    } from '@ui-sdk/svelte/tooltip';
    import type { TooltipProviderProps } from '.';
    import { setTooltipProviderContext, type TooltipPayload } from './context';
    import { createRollingText, tooltipContentClass } from './text';

    let { children, delay = 500, closeDelay = 100 }: TooltipProviderProps = $props();

    const controller = createTooltipController<TooltipPayload>();
    setTooltipProviderContext({ controller });

    let payload = $state.raw<TooltipPayload>();
    let label = $state<HTMLElement>();

    $effect(() => {
        if (!label) {
            return;
        }
        const show = createRollingText(label);

        $effect(() => {
            if (payload && !payload.rich) {
                show(payload.text, payload);
            }
        });
    });
</script>

{@render children?.()}

<TooltipPrimitive
    {controller}
    {delay}
    {closeDelay}
    onPayloadChange={(next) => {
        payload = next as TooltipPayload;
    }}
>
    <TooltipContent
        side={payload?.side ?? 'top'}
        sideOffset={8}
        collisionPadding={8}
        data-ui="tooltip-content"
        class={tooltipContentClass(payload?.className ?? '')}
    >
        {#if payload?.rich}
            <span class="mielui-tooltip-label">{@render payload.content?.()}</span>
        {:else}
            <span bind:this={label} class="mielui-tooltip-label"></span>
        {/if}
    </TooltipContent>
</TooltipPrimitive>
