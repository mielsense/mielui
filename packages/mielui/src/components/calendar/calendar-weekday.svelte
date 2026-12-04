<script lang="ts">
    import { cn, type WithElement } from '@mielui/svelte/utils';
    import type { CalendarWeekdayState } from '@ui-sdk/core/calendar';
    import { CalendarWeekday } from '@ui-sdk/svelte/calendar';
    import type { Snippet } from 'svelte';
    import type { HTMLThAttributes } from 'svelte/elements';

    let {
        class: className,
        element = $bindable(null),
        index,
        children,
        ...rest
    }: WithElement<
        Omit<HTMLThAttributes, 'children'> & {
            /** The column, from 0. */
            index: number;
            /** Custom content, from the weekday's label and full name. */
            children?: Snippet<[CalendarWeekdayState]>;
        },
        HTMLTableCellElement
    > = $props();
</script>

<CalendarWeekday {...rest} {index}>
    {#snippet render({ props, state })}
        <th
            {...props}
            bind:this={element}
            data-ui="calendar-weekday"
            class={cn(
                className,
                'h-8 max-w-[var(--calendar-cell-size)] truncate p-0 text-center text-xs [font-weight:var(--font-weight-body)] text-foreground-muted'
            )}
        >
            {#if children}
                {@render children(state)}
            {:else}
                {state.label}
            {/if}
        </th>
    {/snippet}
</CalendarWeekday>
