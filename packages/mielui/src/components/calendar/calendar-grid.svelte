<script lang="ts">
    import { cn, type WithElement } from '@mielui/svelte/utils';
    import type { CalendarGridState } from '@ui-sdk/core/calendar';
    import { CalendarGrid } from '@ui-sdk/svelte/calendar';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import Weekdays from './calendar-weekdays.svelte';
    import Weeks from './calendar-weeks.svelte';

    let {
        class: className,
        element = $bindable(null),
        offset = 0,
        children,
        ...rest
    }: WithElement<
        Omit<HTMLAttributes<HTMLTableElement>, 'children'> & {
            /** Which of the months shown it is, from 0. */
            offset?: number;
            /** Replaces the default weekdays and weeks. Receives the month's label and weeks. */
            children?: Snippet<[CalendarGridState]>;
        },
        HTMLTableElement
    > = $props();
</script>

<CalendarGrid {...rest} {offset}>
    {#snippet render({ props, state })}
        <table
            {...props}
            bind:this={element}
            data-ui="calendar-grid"
            class={cn(className, 'w-full table-fixed border-collapse select-none')}
        >
            {#if children}
                {@render children(state)}
            {:else}
                <Weekdays />
                <Weeks />
            {/if}
        </table>
    {/snippet}
</CalendarGrid>
