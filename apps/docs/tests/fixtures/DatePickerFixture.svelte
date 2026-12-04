<script lang="ts">
    import * as DatePicker from '@mielui/svelte/components/date-picker';

    let {
        required = false,
        invalidLabel = 'Type a real date.',
        inputId,
        onValueChange,
        onsubmit
    }: {
        required?: boolean;
        invalidLabel?: string;
        inputId?: string;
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
    <DatePicker.Root
        bind:value
        {required}
        today="2026-09-10"
        labels={{
            invalid: invalidLabel
        }}
        onValueChange={(next) => {
            onValueChange?.(next);
        }}
    >
        <DatePicker.Label>Publish date</DatePicker.Label>
        <DatePicker.Input name="publishDate" id={inputId} />
        <DatePicker.Trigger />
        <DatePicker.Content>
            <DatePicker.Calendar />
        </DatePicker.Content>
    </DatePicker.Root>
    <output data-testid="value">{JSON.stringify(value)}</output>
    <button type="submit">Submit</button>
</form>
