<script lang="ts">
    import * as DateRangePicker from '@mielui/svelte/components/date-range-picker';

    let value = $state<[string, string] | null>(['2026-09-17', '2026-09-23']);
</script>

<div class="w-full max-w-lg">
    <DateRangePicker.Root bind:value>
        <div class="grid gap-2">
            <DateRangePicker.Label>Travel dates</DateRangePicker.Label>
            <div class="flex flex-wrap items-center gap-2">
                <DateRangePicker.Input type="start" name="startDate" aria-label="Start date" />
                <DateRangePicker.Input type="end" name="endDate" aria-label="End date" />
                <DateRangePicker.Trigger />
            </div>
            <p class="text-sm text-foreground-muted">
                Choose a start and end date, or edit each field.
            </p>
        </div>
        <DateRangePicker.Content>
            <DateRangePicker.Calendar />
        </DateRangePicker.Content>
    </DateRangePicker.Root>
</div>
