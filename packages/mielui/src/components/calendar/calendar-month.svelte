<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import type { CalendarMonthProps } from '.';
    import Grid from './calendar-grid.svelte';
    import Weekdays from './calendar-weekdays.svelte';
    import Weeks from './calendar-weeks.svelte';
    import { getCalendarContext } from './context';

    let {
        offset = 0,
        showHeading = false,
        day,
        class: className,
        ...rest
    }: CalendarMonthProps = $props();
    const context = getCalendarContext();
</script>

<div
    {...rest}
    data-ui="calendar-month"
    class={cn(className, 'w-[calc(var(--calendar-cell-size)*7)] max-w-full shrink-0 space-y-2')}
>
    <Grid {offset}>
        {#snippet children(grid)}
            {#if showHeading}
                <caption class="pb-2 text-center text-sm font-medium">
                    {grid.label}
                </caption>
            {/if}
            <Weekdays />
            <Weeks>
                {#snippet children(cell)}
                    {#if day}
                        <context.Day value={cell.date}>
                            {#snippet children(state)}
                                {@render day(state.date)}
                            {/snippet}
                        </context.Day>
                    {:else}
                        <context.Day value={cell.date} />
                    {/if}
                {/snippet}
            </Weeks>
        {/snippet}
    </Grid>
</div>
