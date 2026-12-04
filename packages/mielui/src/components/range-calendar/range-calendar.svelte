<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { Calendar as CalendarPrimitive } from '@ui-sdk/svelte/calendar';
    import Body from '../calendar/calendar-body.svelte';
    import { setCalendarContext } from '../calendar/context';
    import { toRange } from '../calendar/value';
    import { calendarClasses } from '../calendar/variants';
    import type { RangeCalendarProps } from '.';
    import Day from './range-calendar-day.svelte';

    let {
        value = $bindable(),
        month = $bindable(),
        onValueChange,
        element = $bindable(null),
        class: className,
        children,
        months = 1,
        fixedWeeks = true,
        weekdayFormat = 'short',
        locale = 'en-US',
        ...rest
    }: RangeCalendarProps = $props();

    setCalendarContext({
        Day,
        get months() {
            return months;
        }
    });
</script>

<CalendarPrimitive
    {...rest}
    mode="range"
    {value}
    onValueChange={(next, details) => {
        const range = toRange(next);
        onValueChange?.(range, details);
        if (!details.canceled) {
            value = range;
        }
    }}
    bind:month
    {months}
    {fixedWeeks}
    {weekdayFormat}
    {locale}
>
    {#snippet render({ props, children: content, state })}
        <div
            {...props}
            bind:this={element}
            data-ui="range-calendar"
            class={cn(className, calendarClasses)}
        >
            {@render content?.(state)}
        </div>
    {/snippet}
    {#if children}
        {@render children()}
    {:else}
        <Body />
    {/if}
</CalendarPrimitive>
