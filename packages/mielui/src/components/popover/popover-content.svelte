<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { PopoverContent } from '@ui-sdk/svelte/popover';
    import { overlaySurface } from '../_internal/surface';
    import type { PopoverContentProps } from '.';
    import { getPopoverContext } from './context';
    import { placementPosition } from './placement';

    let {
        children,
        class: className,
        surface,
        surfaceClass,
        allowClickOutside = true,
        refElement,
        focusTrap = true,
        lockScroll = true,
        ...rest
    }: PopoverContentProps = $props();

    const context = getPopoverContext();
    context.content = {
        get allowClickOutside() {
            return allowClickOutside;
        },
        get focusTrap() {
            return focusTrap;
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

<PopoverContent
    {...rest}
    side={position.side}
    align={position.align}
    sideOffset={8}
    collisionPadding={8}
    anchor={refElement}
    data-ui="popover-content"
    data-surface={surface}
    class={cn(
        className,
        overlaySurface(surface),
        'mielui-popup mielui-motion-panel mielui-float-frame flex flex-col overflow-hidden text-sm text-[var(--color-foreground)] shadow-[var(--elevation-float)]',
        'max-w-[min(var(--available-width,100vw),calc(100vw-calc(var(--spacing)*4)))] max-h-[min(var(--available-height,100vh),calc(100vh-calc(var(--spacing)*4)))]'
    )}
>
    <div
        class={cn(
            surfaceClass,
            'mielui-inset-surface min-h-0 max-h-[inherit] flex-1 overflow-auto overscroll-contain p-4'
        )}
    >
        {@render children?.()}
    </div>
</PopoverContent>
