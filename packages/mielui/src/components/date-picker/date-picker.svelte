<script lang="ts">
    import { datePattern } from '@ui-sdk/core/date';
    import { DatePicker as DatePickerPrimitive } from '@ui-sdk/svelte/date-picker';
    import Day from '../calendar/calendar-day.svelte';
    import { setCalendarContext } from '../calendar/context';
    import { toDate } from '../calendar/value';
    import type { DatePickerProps } from '.';
    import { type DatePickerField, setDatePickerContext } from './context';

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
    let field = $state<DatePickerField>();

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
            return field?.id ?? `${id}-start`;
        },
        inputId(type) {
            return `${id}-${type}`;
        },
        setField(type, next) {
            if (type === 'start') {
                field = next;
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
    name={field?.name}
    form={field?.form}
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
