<script lang="ts">
    import { Popover as PopoverPrimitive } from '@ui-sdk/svelte/popover';
    import type { PopoverProps } from '.';
    import { type PopoverContext, setPopoverContext } from './context';

    let {
        open = $bindable(false),
        onOpenChange,
        placement = 'bottom',
        children,
        hoverable = false,
        delay = 0,
        closeDelay = 150,
        inert = true
    }: PopoverProps = $props();

    const context = $state<PopoverContext>({
        get open() {
            return open;
        },
        get placement() {
            return placement;
        },
        content: {
            allowClickOutside: true,
            focusTrap: true,
            lockScroll: true
        }
    });
    setPopoverContext(context);

    const modal = $derived.by(() => {
        if (hoverable || !context.content.focusTrap) {
            return false;
        }

        return inert && context.content.lockScroll ? true : 'trap-focus';
    });
</script>

<PopoverPrimitive
    bind:open
    {modal}
    openOnHover={hoverable}
    {delay}
    {closeDelay}
    onOpenChange={(next, details) => {
        if (!next && details.reason === 'outside-press' && !context.content.allowClickOutside) {
            details.cancel();
            return;
        }
        onOpenChange?.(next);
    }}
>
    {@render children?.()}
</PopoverPrimitive>
