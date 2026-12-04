<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { DatePickerContent } from '@ui-sdk/svelte/date-picker';
    import { overlaySurface } from '../_internal/surface';
    import type { DatePickerContentProps } from '.';
    import { getDatePickerContext } from './context';
    import { dateContentClasses } from './variants';

    let {
        children,
        class: className,
        element = $bindable(null),
        surface,
        sideOffset = 6,
        align = 'start',
        collisionPadding = 8,
        'aria-label': ariaLabel,
        ...rest
    }: DatePickerContentProps = $props();
    const context = getDatePickerContext();
    const label = $derived(ariaLabel ?? context.labels.content);
</script>

<DatePickerContent {...rest} aria-label={label} {sideOffset} {align} {collisionPadding}>
    {#snippet render({ props })}
        <div
            {...props}
            bind:this={element}
            data-ui="date-picker-content"
            data-surface={surface}
            class={cn(className, overlaySurface(surface), dateContentClasses)}
        >
            <div class="mielui-inset-surface min-w-0 p-0">
                {@render children?.()}
            </div>
        </div>
    {/snippet}
</DatePickerContent>
