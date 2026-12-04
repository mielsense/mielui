<script lang="ts">
    import { cn, travelingHighlight } from '@mielui/svelte/utils';
    import { MenuContent } from '@ui-sdk/svelte/menu';
    import { overlaySurface } from '../_internal/surface';
    import type { ContextMenuContentProps as Props } from '.';

    let { children, class: className, surface, ...rest }: Props = $props();
</script>

<MenuContent
    {...rest}
    side="right"
    sideOffset={4}
    collisionPadding={8}
    align="start"
    data-ui="context-menu-content"
    data-surface={surface}
    class={cn(
        className,
        overlaySurface(surface),
        'mielui-popup mielui-motion-panel mielui-float-frame flex min-w-48 flex-col overflow-hidden text-sm text-foreground outline-none shadow-[var(--elevation-float)]',
        'max-w-[min(var(--available-width,100vw),calc(100vw-calc(var(--spacing)*4)))] max-h-[min(var(--available-height,100vh),calc(100vh-calc(var(--spacing)*4)))]'
    )}
>
    <div
        use:travelingHighlight
        class="mielui-inset-surface flex min-h-0 flex-col overflow-auto overscroll-contain p-1 [&>*]:shrink-0 [&:has([data-destructive]:is(:hover,:focus-visible,[data-highlighted]))>.mielui-item-highlight]:bg-[var(--color-error-soft)]"
    >
        {@render children?.()}
    </div>
</MenuContent>
