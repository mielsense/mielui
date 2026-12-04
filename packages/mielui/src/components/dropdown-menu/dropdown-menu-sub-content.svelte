<script lang="ts">
    import { cn, dynamicWidth, travelingHighlight } from '@mielui/svelte/utils';
    import { MenuSubContent } from '@ui-sdk/svelte/menu';
    import type { Snippet } from 'svelte';
    import { overlaySurface } from '../_internal/surface';

    type Props = {
        surface?: 'solid' | 'glass';
        children: Snippet;
        class?: string;
        dynamic?: boolean;
    };

    let { children, class: className, surface, dynamic = false, ...rest }: Props = $props();
</script>

<MenuSubContent
    {...rest}
    sideOffset={4}
    collisionPadding={8}
    data-ui="dropdown-menu-sub-content"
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
        use:dynamicWidth={{ enabled: dynamic }}
        class="mielui-inset-surface flex min-h-0 flex-col overflow-auto overscroll-contain p-1 [&>*]:shrink-0 [&:has([data-destructive]:is(:hover,:focus-visible,[data-highlighted]))>.mielui-item-highlight]:bg-[var(--color-error-soft)]"
    >
        {@render children?.()}
    </div>
</MenuSubContent>
