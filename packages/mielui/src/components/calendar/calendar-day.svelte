<script lang="ts">
    import { cn, type WithElement } from '@mielui/svelte/utils';
    import type { CalendarDayState } from '@ui-sdk/core/calendar';
    import { CalendarDay } from '@ui-sdk/svelte/calendar';
    import type { Snippet } from 'svelte';
    import type { HTMLTdAttributes } from 'svelte/elements';

    let {
        class: className,
        element = $bindable(null),
        value,
        children,
        ...rest
    }: WithElement<
        Omit<HTMLTdAttributes, 'children'> & {
            /** Its ISO date. */
            value: string;
            /** Custom content, from the day's state. */
            children?: Snippet<[CalendarDayState]>;
        },
        HTMLTableCellElement
    > = $props();
</script>

<CalendarDay {...rest} {value}>
    {#snippet render({ props, state })}
        {@const { selected, today, disabled, unavailable, outside, label } = state}
        <td
            {...props}
            bind:this={element}
            data-ui="calendar-day"
            class="group/day relative px-0 py-px text-center align-middle outline-none focus-visible:z-10 data-disabled:pointer-events-none"
        >
            <span
                data-selected={selected || undefined}
                data-today={today || undefined}
                data-disabled={disabled || undefined}
                data-unavailable={unavailable || undefined}
                data-outside={outside || undefined}
                class={cn(
                    className,
                    'relative flex h-[var(--calendar-cell-size)] w-full cursor-[var(--ui-cursor-interactive)] items-center justify-center rounded-[var(--radius-control)] text-sm tabular-nums group-hover/day:bg-[var(--color-wash)] group-focus-visible/day:shadow-[var(--focus-ring)] data-disabled:not-data-unavailable:opacity-[var(--opacity-disabled)] data-unavailable:line-through data-unavailable:text-foreground-muted data-outside:opacity-40',
                    'data-today:[font-weight:var(--font-weight-label)] data-today:after:absolute data-today:after:bottom-1 data-today:after:left-1/2 data-today:after:size-1 data-today:after:-translate-x-1/2 data-today:after:rounded-full data-today:after:bg-foreground',
                    'mielui-glow [--mielui-glow-color:var(--color-primary)] [--mielui-glow-light:0.6] not-data-selected:bg-none not-data-selected:before:hidden data-selected:text-[var(--color-on-primary)] data-selected:shadow-[var(--mielui-glow-shadow)] data-selected:after:bg-[var(--color-on-primary)] data-selected:group-focus-visible/day:shadow-[var(--focus-ring),var(--mielui-glow-shadow)]'
                )}
            >
                {#if children}
                    {@render children(state)}
                {:else}
                    {label}
                {/if}
            </span>
        </td>
    {/snippet}
</CalendarDay>
