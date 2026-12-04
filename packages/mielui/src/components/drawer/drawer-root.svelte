<script lang="ts">
    import { Drawer as Primitive } from '@ui-sdk/svelte/drawer';
    import type { DrawerProps } from '.';
    import { type DrawerContext, setDrawerContext } from './context';

    let {
        open = $bindable(false),
        side = 'bottom',
        dismissible = true,
        onOpenChange,
        children
    }: DrawerProps = $props();
    const context = $state<DrawerContext>({
        footer: undefined
    });
    setDrawerContext(context);
</script>

<Primitive bind:open {side} {dismissible} {onOpenChange}> {@render children?.()} </Primitive>
