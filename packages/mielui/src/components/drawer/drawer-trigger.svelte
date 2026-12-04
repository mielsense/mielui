<script lang="ts">
    import { cn, pressable } from '@mielui/svelte/utils';
    import { DrawerTrigger } from '@ui-sdk/svelte/drawer';
    import { button } from '../button/variants';
    import type { DrawerTriggerProps } from '.';

    let {
        element = $bindable(null),
        children,
        class: className,
        onclick,
        disabled,
        ...rest
    }: DrawerTriggerProps = $props();
</script>

<DrawerTrigger disabled={disabled ?? undefined} {onclick}>
    {#snippet render({ props })}
        <button
            type="button"
            {...rest}
            {...props}
            bind:this={element}
            {@attach pressable}
            data-ui="drawer-trigger"
            class={cn(className, button({ variant: 'primary', size: 'md' }))}
        >
            {@render children?.()}
        </button>
    {/snippet}
</DrawerTrigger>
