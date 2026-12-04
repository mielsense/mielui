<script lang="ts">
    import * as DateRangePicker from '@mielui/svelte/components/date-range-picker';

    let {
        onValueChange,
        onsubmit
    }: {
        onValueChange?: (value: [string, string] | null) => void;
        onsubmit?: (data: FormData) => void;
    } = $props();

    let value = $state<[string, string] | null>(null);
</script>

<form
    onsubmit={(event) => {
        event.preventDefault();
        onsubmit?.(new FormData(event.currentTarget));
    }}
>
    <DateRangePicker.Root
        bind:value
        today="2026-09-10"
        onValueChange={(next) => {
            onValueChange?.(next);
        }}
    >
        <DateRangePicker.Label>Travel dates</DateRangePicker.Label>
        <DateRangePicker.Input type="start" name="arrival" aria-label="Arrival" />
        <DateRangePicker.Input type="end" name="departure" aria-label="Departure" />
        <DateRangePicker.Trigger />
        <DateRangePicker.Content>
            <DateRangePicker.Calendar />
        </DateRangePicker.Content>
    </DateRangePicker.Root>
    <output data-testid="value">{JSON.stringify(value)}</output>
    <button type="submit">Submit</button>
</form>
