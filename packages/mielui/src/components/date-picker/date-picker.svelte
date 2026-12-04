<script lang="ts">
    import { DatePicker as DatePickerPrimitive } from '@ui-sdk/svelte/date-picker';
    import Day from '../calendar/calendar-day.svelte';
    import { setCalendarContext } from '../calendar/context';
    import { toDate } from '../calendar/value';
    import type { DatePickerProps } from '.';
    import { setDatePickerContext } from './context';
    import { createDatePickerController } from './controller.svelte';

    let {
        value = $bindable(),
        month = $bindable(),
        open = $bindable(false),
        onValueChange,
        element = $bindable(null),
        locale = 'en-US',
        disabled = false,
        months = 1,
        fixedWeeks = true,
        weekdayFormat = 'short',
        labels,
        children,
        ...rest
    }: DatePickerProps = $props();

    const id = $props.id();
    const controller = createDatePickerController({
        get id() {
            return id;
        },
        get labels() {
            return labels;
        },
        get locale() {
            return locale;
        },
        get disabled() {
            return disabled;
        }
    });

    setDatePickerContext(controller.context);
    setCalendarContext({
        Day,
        get months() {
            return months;
        }
    });
</script>

<DatePickerPrimitive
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
    bind:open
    name={controller.start?.name}
    form={controller.start?.form}
    {locale}
    {disabled}
    {months}
    {fixedWeeks}
    {weekdayFormat}
>
    {#snippet render({ props, children: content, state })}
        <div {...props} bind:this={element}>
            {@render content?.(state)}
        </div>
    {/snippet}
    {@render children?.()}
</DatePickerPrimitive>
