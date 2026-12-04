<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { DrawerBackdrop } from '@ui-sdk/svelte/drawer';
    import type { DrawerOverlayProps } from '.';

    let {
        element = $bindable(null),
        children,
        class: className,
        ...rest
    }: DrawerOverlayProps = $props();
</script>

<DrawerBackdrop>
    {#snippet render({ props })}
        <div
            {...rest}
            {...props}
            bind:this={element}
            data-ui="drawer-overlay"
            class={cn(className, 'mielui-overlay-scrim fixed inset-0')}
        >
            {@render children?.()}
        </div>
    {/snippet}
</DrawerBackdrop>
