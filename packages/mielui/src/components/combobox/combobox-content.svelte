<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { ComboboxContent } from '@ui-sdk/svelte/combobox';
    import { overlaySurface } from '../_internal/surface';
    import { placementPosition } from '../popover/placement';
    import type { ComboboxContentProps } from '.';
    import ComboboxSearch from './combobox-search.svelte';
    import { getComboboxContext } from './context';

    let {
        children,
        class: className,
        surface,
        surfaceClass,
        allowClickOutside = true,
        refElement,
        lockScroll = true,
        ...rest
    }: ComboboxContentProps = $props();
    const context = getComboboxContext();
    const { state } = context;

    context.content = {
        get allowClickOutside() {
            return allowClickOutside;
        },
        get lockScroll() {
            return lockScroll;
        }
    };

    const position = $derived(
        refElement
            ? {
                  side: 'right' as const,
                  align: 'start' as const
              }
            : placementPosition(context.placement)
    );
</script>

<ComboboxContent
    {...rest}
    keepMounted
    side={position.side}
    align={position.align}
    sideOffset={6}
    collisionPadding={8}
    anchor={refElement ?? context.anchor}
    data-ui="combobox-content"
    data-surface={surface}
    class={cn(
        className,
        overlaySurface(surface),
        'mielui-popup mielui-motion-panel mielui-float-frame flex max-h-[var(--available-height)] max-w-[var(--available-width)] w-[var(--anchor-width)] min-w-[var(--anchor-width)] flex-col overflow-hidden text-sm text-foreground shadow-[var(--elevation-float)] outline-none motion-reduce:transition-none'
    )}
>
    <div
        class={cn(surfaceClass, 'mielui-inset-surface flex min-h-0 flex-1 flex-col overflow-hidden p-0')}
    >
        {#if state.searchPlacement === 'menu'}
            <ComboboxSearch />
        {/if}
        {@render children?.()}
    </div>
</ComboboxContent>
