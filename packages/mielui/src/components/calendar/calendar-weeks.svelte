<script lang="ts">
    import type { CalendarGridCell } from '@ui-sdk/core/calendar';
    import { CalendarWeeks } from '@ui-sdk/svelte/calendar';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { getCalendarContext } from './context';

    let {
        class: className,
        children: content,
        ...rest
    }: Omit<HTMLAttributes<HTMLTableSectionElement>, 'children'> & {
        /** Renders each cell's day, with a Day whose `value` is `cell.date`. */
        children?: Snippet<[cell: CalendarGridCell]>;
    } = $props();
    const context = getCalendarContext();
</script>

<CalendarWeeks {...rest} data-ui="calendar-weeks" class={className}>
    {#snippet children(cell)}
        {#if content}
            {@render content(cell)}
        {:else}
            <context.Day value={cell.date} />
        {/if}
    {/snippet}
</CalendarWeeks>
