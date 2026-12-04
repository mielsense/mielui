<script lang="ts">
    import * as RangeCalendar from '@mielui/svelte/components/range-calendar';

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
    <RangeCalendar.Root
        bind:value
        defaultMonth="2026-09"
        today="2026-09-10"
        onValueChange={(next) => {
            onValueChange?.(next);
        }}
    />
    <input type="hidden" name="start" value={value?.[0] ?? ''} />
    <input type="hidden" name="end" value={value?.[1] ?? ''} />
    <output data-testid="value">{JSON.stringify(value)}</output>
    <button type="submit">Submit</button>
</form>
