<script lang="ts">
    import { CalendarWeekdays } from '@ui-sdk/svelte/calendar';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import Weekday from './calendar-weekday.svelte';

    let {
        children: content,
        ...rest
    }: Omit<HTMLAttributes<HTMLTableSectionElement>, 'children'> & {
        /** Renders each column header from its index, with a Weekday. */
        children?: Snippet<[index: number]>;
    } = $props();
</script>

<CalendarWeekdays {...rest} data-ui="calendar-weekdays">
    {#snippet children(index)}
        {#if content}
            {@render content(index)}
        {:else}
            <Weekday {index} />
        {/if}
    {/snippet}
</CalendarWeekdays>
