<script lang="ts">
    import { cn, dynamicWidth, travelingHighlight } from '@mielui/svelte/utils';
    import { MenuContent } from '@ui-sdk/svelte/menu';
    import type { Snippet } from 'svelte';
    import { overlaySurface } from '../_internal/surface';
    import type { PopoverContentProps } from '../popover';
    import { getDropdownMenuContext } from './context';

    type Props = {
        children: Snippet;
        class?: string;
        dynamic?: boolean;
    } & Omit<PopoverContentProps, 'children' | 'class' | 'surfaceClass'>;

    let {
        children,
        class: className,
        surface,
        dynamic = false,
        allowClickOutside = true,
        focusTrap = false,
        lockScroll = false,
        refElement,
        ...rest
    }: Props = $props();

    const menu = getDropdownMenuContext();
    menu.content = {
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
</script>

<MenuContent
    {...rest}
    side={refElement ? 'right' : 'bottom'}
    align="start"
    sideOffset={4}
    collisionPadding={8}
    anchor={refElement}
    data-ui="dropdown-menu-content"
    data-surface={surface}
    class={cn(
        className,
        overlaySurface(surface),
        'mielui-popup mielui-motion-panel mielui-float-frame flex flex-col overflow-hidden text-sm text-foreground outline-none shadow-[var(--elevation-float)]',
        'max-w-[min(var(--available-width,100vw),calc(100vw-calc(var(--spacing)*4)))] max-h-[min(var(--available-height,100vh),calc(100vh-calc(var(--spacing)*4)))]',
        'min-w-[max(calc(var(--spacing)*48),var(--anchor-width,0px))]'
    )}
>
    <div
        use:travelingHighlight
        use:dynamicWidth={{ enabled: dynamic }}
        class="mielui-inset-surface flex min-h-0 flex-col overflow-auto overscroll-contain p-1 [&>*]:shrink-0 [&:has([data-destructive]:is(:hover,:focus-visible,[data-highlighted]))>.mielui-item-highlight]:bg-[var(--color-error-soft)]"
    >
        {@render children?.()}
    </div>
</MenuContent>
