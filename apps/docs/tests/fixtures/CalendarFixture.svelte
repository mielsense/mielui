<script lang="ts">
    import * as Calendar from '@mielui/svelte/components/calendar';

    let {
        onValueChange,
        onsubmit
    }: {
        onValueChange?: (value: string | null) => void;
        onsubmit?: (data: FormData) => void;
    } = $props();

    let value = $state<string | null>(null);
</script>

<form
    onsubmit={(event) => {
        event.preventDefault();
        onsubmit?.(new FormData(event.currentTarget));
    }}
>
    <Calendar.Root
        bind:value
        defaultMonth="2026-09"
        today="2026-09-10"
        onValueChange={(next) => {
            onValueChange?.(next);
        }}
    />
    <input type="hidden" name="date" value={value ?? ''} />
    <output data-testid="value">{JSON.stringify(value)}</output>
    <button type="submit">Submit</button>
</form>
