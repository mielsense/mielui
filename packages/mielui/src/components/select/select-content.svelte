<script lang="ts">
    import { cn, dynamicWidth, travelingHighlight } from '@mielui/svelte/utils';
    import { SelectContent } from '@ui-sdk/svelte/select';
    import { overlaySurface } from '../_internal/surface';
    import type { SelectContentProps } from '.';
    import { getSelectContext } from './context';

    const context = getSelectContext();

    let { surface, children, class: className, dynamic = false }: SelectContentProps = $props();
</script>

<SelectContent
    id={`${context.id}-content`}
    aria-labelledby={context.triggerId}
    keepMounted
    side="bottom"
    align="start"
    sideOffset={6}
    collisionPadding={8}
    data-ui="select-content"
    data-surface={surface}
    class={cn(
        className,
        overlaySurface(surface),
        'mielui-popup mielui-motion-panel mielui-float-frame flex min-w-[var(--anchor-width)] max-h-[var(--available-height)] flex-col overflow-hidden text-sm text-foreground shadow-[var(--elevation-float)] outline-none motion-reduce:transition-none'
    )}
>
    <div
        {@attach travelingHighlight()}
        {@attach dynamic && dynamicWidth()}
        class="mielui-inset-surface min-h-0 flex-1 overflow-auto overscroll-contain p-1"
    >
        {@render children?.()}
    </div>
</SelectContent>
