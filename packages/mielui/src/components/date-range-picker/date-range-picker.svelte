<script lang="ts">
    import { DatePicker as DatePickerPrimitive } from '@ui-sdk/svelte/date-picker';
    import { setCalendarContext } from '../calendar/context';
    import { toRange } from '../calendar/value';
    import { setDatePickerContext } from '../date-picker/context';
    import { createDatePickerController } from '../date-picker/controller.svelte';
    import Day from '../range-calendar/range-calendar-day.svelte';
    import type { DateRangePickerProps } from '.';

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
    }: DateRangePickerProps = $props();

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
    bind:open
    startName={controller.start?.name}
    endName={controller.end?.name}
    form={controller.start?.form ?? controller.end?.form}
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
