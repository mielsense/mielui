<script lang="ts">
    import { HoverCard as HoverCardPrimitive } from '@ui-sdk/svelte/hover-card';
    import type { HoverCardProps } from '.';
    import { setHoverCardContext } from './context';

    let {
        open = $bindable(false),
        delay = 200,
        closeDelay = 150,
        placement = 'bottom',
        children
    }: HoverCardProps = $props();
    const id = $props.id();
    const state = $state({ title: false, description: false });
    setHoverCardContext({
        id,
        state,
        get open() {
            return open;
        },
        set open(next: boolean) {
            open = next;
        },
        get placement() {
            return placement;
        }
    });
</script>

<HoverCardPrimitive bind:open {delay} {closeDelay}> {@render children?.()} </HoverCardPrimitive>
