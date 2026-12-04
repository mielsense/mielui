<script lang="ts">
    import { datePattern } from '@ui-sdk/core/date';
    import { DatePicker as DatePickerPrimitive } from '@ui-sdk/svelte/date-picker';
    import { setCalendarContext } from '../calendar/context';
    import { toRange } from '../calendar/value';
    import { type DatePickerField, setDatePickerContext } from '../date-picker/context';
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
    let start = $state<DatePickerField>();
    let end = $state<DatePickerField>();

    setDatePickerContext({
        get labels() {
            return labels ?? {};
        },
        get placeholder() {
            return datePattern(locale).placeholder.toLowerCase();
        },
        get disabled() {
            return disabled;
        },
        get labelFor() {
            return start?.id ?? `${id}-start`;
        },
        inputId(type) {
            return `${id}-${type}`;
        },
        setField(type, next) {
            if (type === 'end') {
                end = next;
            } else {
                start = next;
            }
        }
    });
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
    startName={start?.name}
    endName={end?.name}
    form={start?.form ?? end?.form}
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
