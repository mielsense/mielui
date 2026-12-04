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
        {@const { selected, rangeStart, rangeEnd, today, disabled, unavailable, outside, label } =
            state}
        {@const preview = props['data-preview']}
        <td
            {...props}
            bind:this={element}
            data-ui="range-calendar-day"
            class="group/day relative px-0 py-px text-center align-middle outline-none focus-visible:z-10 data-disabled:pointer-events-none bg-clip-content bg-origin-content [--range-band-dir:to_right] [--range-band-end:transparent] [--range-band-start:transparent] rtl:[--range-band-dir:to_left] [td:is([data-selected],[data-preview])+&]:[--range-band-start:var(--color-wash)] [&:has(+td:is([data-selected],[data-preview]))]:[--range-band-end:var(--color-wash)] [&:is([data-range-start],[data-range-end])]:bg-[image:linear-gradient(var(--range-band-dir),var(--range-band-start)_50%,var(--range-band-end)_50%)]"
        >
            <span
                data-selected={selected || undefined}
                data-preview={preview}
                data-range-start={rangeStart || undefined}
                data-range-end={rangeEnd || undefined}
                data-today={today || undefined}
                data-disabled={disabled || undefined}
                data-unavailable={unavailable || undefined}
                data-outside={outside || undefined}
                class={cn(
                    className,
                    'relative flex h-[var(--calendar-cell-size)] w-full cursor-[var(--ui-cursor-interactive)] items-center justify-center rounded-[var(--radius-control)] text-sm tabular-nums group-hover/day:bg-[var(--color-wash)] group-focus-visible/day:shadow-[var(--focus-ring)] data-disabled:not-data-unavailable:opacity-[var(--opacity-disabled)] data-unavailable:line-through data-unavailable:text-foreground-muted data-outside:opacity-40',
                    'data-today:[font-weight:var(--font-weight-label)] data-today:after:absolute data-today:after:bottom-1 data-today:after:left-1/2 data-today:after:size-1 data-today:after:-translate-x-1/2 data-today:after:rounded-full data-today:after:bg-foreground',
                    'data-selected:rounded-none data-selected:bg-[var(--color-wash)] data-preview:rounded-none data-preview:bg-[var(--color-wash)] [td:first-child_&]:rounded-s-[var(--radius-control)] [td:last-child_&]:rounded-e-[var(--radius-control)] [td:not(:is([data-preview],[data-selected]))+td_&[data-preview]]:rounded-s-[var(--radius-control)] [td:not(:has(+td:is([data-preview],[data-selected])))_&[data-preview]]:rounded-e-[var(--radius-control)]',
                    'mielui-glow [--mielui-glow-color:var(--color-primary)] [--mielui-glow-light:0.6] [&:not([data-range-start],[data-range-end])]:bg-none [&:not([data-range-start],[data-range-end])]:before:hidden [td>&:is([data-range-start],[data-range-end])]:rounded-[var(--radius-control)] [td>&:is([data-range-start],[data-range-end])]:text-[var(--color-on-primary)] [td>&:is([data-range-start],[data-range-end])]:shadow-[var(--mielui-glow-shadow)] [td>&:is([data-range-start],[data-range-end])]:after:bg-[var(--color-on-primary)] [td:focus-visible>&:is([data-range-start],[data-range-end])]:shadow-[var(--focus-ring),var(--mielui-glow-shadow)]'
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
