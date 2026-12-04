<script lang="ts">
    import { cn, pressable } from '@mielui/svelte/utils';
    import { DrawerClose } from '@ui-sdk/svelte/drawer';
    import { button } from '../button/variants';
    import type { DrawerCloseProps } from '.';

    let {
        element = $bindable(null),
        children,
        class: className,
        onclick,
        ...rest
    }: DrawerCloseProps = $props();
</script>

<DrawerClose {onclick}>
    {#snippet render({ props })}
        <button
            type="button"
            {...rest}
            {...props}
            bind:this={element}
            {@attach pressable}
            data-ui="drawer-close"
            class={cn(className, button({ variant: 'ghost', size: 'md' }))}
        >
            {@render children?.()}
        </button>
    {/snippet}
</DrawerClose>
