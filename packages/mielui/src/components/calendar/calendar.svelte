<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { Calendar as CalendarPrimitive } from '@ui-sdk/svelte/calendar';
    import type { CalendarProps } from '.';
    import Body from './calendar-body.svelte';
    import Day from './calendar-day.svelte';
    import { setCalendarContext } from './context';
    import { toDate } from './value';
    import { calendarClasses } from './variants';

    let {
        value = $bindable(),
        month = $bindable(),
        onValueChange,
        element = $bindable(null),
        class: className,
        children,
        months = 1,
        fixedWeeks = true,
        deselectable = true,
        weekdayFormat = 'short',
        locale = 'en-US',
        ...rest
    }: CalendarProps = $props();

    setCalendarContext({
        Day,
        get months() {
            return months;
        }
    });
</script>

<CalendarPrimitive
    {...rest}
    mode="single"
    {value}
    onValueChange={(next, details) => {
        const date = toDate(next);
        onValueChange?.(date, details);
        if (!details.canceled) {
            value = date;
        }
    }}
    bind:month
    {months}
    {fixedWeeks}
    {deselectable}
    {weekdayFormat}
    {locale}
>
    {#snippet render({ props, children: content, state })}
        <div
            {...props}
            bind:this={element}
            data-ui="calendar"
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
