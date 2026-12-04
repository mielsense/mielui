<script lang="ts">
    import { Button } from '@mielui/svelte/components/button';
    import { TooltipTrigger } from '@ui-sdk/svelte/tooltip';
    import type { TooltipTriggerProps } from '.';
    import { getTooltipContext } from './context';

    let {
        showOnClick = false,
        render: renderTrigger,
        children,
        element = $bindable(),
        variant,
        size,
        unstyled,
        status,
        loading,
        labels,
        type,
        ...rest
    }: TooltipTriggerProps = $props();

    const context = getTooltipContext();
    context.trigger = {
        get showOnClick() {
            return showOnClick;
        }
    };
</script>

<TooltipTrigger {...rest} controller={context.shared?.controller} payload={context.payload}>
    {#snippet render({ props })}
        {#if renderTrigger}
            {@render renderTrigger({ props })}
        {:else}
            <Button
                bind:element
                {...props}
                {type}
                {variant}
                {size}
                {unstyled}
                {status}
                {loading}
                {labels}
            >
                {@render children?.()}
            </Button>
        {/if}
    {/snippet}
</TooltipTrigger>
