<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { HoverCardContent } from '@ui-sdk/svelte/hover-card';
    import { overlaySurface } from '../_internal/surface';
    import type { HoverCardContentProps } from '.';
    import { getHoverCardContext } from './context';

    let {
        class: className,
        children,
        sideOffset = 8,
        surface,
        ...rest
    }: HoverCardContentProps = $props();
    const sides = ['top', 'bottom', 'left', 'right'] as const;
    const aligns = ['start', 'end'] as const;
    const context = getHoverCardContext();
    const side = $derived(sides.find((item) => context.placement.startsWith(item)) ?? 'bottom');
    const align = $derived(
        aligns.find((item) => context.placement.endsWith(`-${item}`)) ?? 'center'
    );
</script>

<HoverCardContent
    {...rest}
    {side}
    {align}
    {sideOffset}
    collisionPadding={8}
    role="dialog"
    aria-modal="false"
    aria-labelledby={context.state.title ? `${context.id}-title` : undefined}
    aria-describedby={context.state.description ? `${context.id}-description` : undefined}
    data-ui="hover-card-content"
    data-surface={surface}
    class={cn(
        className,
        overlaySurface(surface),
        'mielui-popup mielui-motion-panel mielui-float-frame w-64 max-w-[calc(100vw-var(--spacing)*4)] overflow-hidden text-[length:var(--font-size-body)] text-foreground shadow-[var(--elevation-float)]'
    )}
>
    <div class="mielui-inset-surface p-4">
        {@render children?.()}
    </div>
</HoverCardContent>
