<script lang="ts">
    import * as DateRangePicker from '@mielui/svelte/components/date-range-picker';

    let value = $state<[string, string] | null>(null);
    let changes = $state(0);
    let lastClose = $state('not closed yet');
</script>

<div class="flex w-full max-w-lg flex-col gap-3">
    <DateRangePicker.Root
        bind:value
        closeOnSelect={false}
        onValueChange={() => {
            changes += 1;
        }}
        onOpenChange={(open, details) => {
            if (!open) {
                lastClose = details.reason;
            }
        }}
    >
        <div class="grid gap-2">
            <DateRangePicker.Label>Report period</DateRangePicker.Label>
            <div class="flex flex-wrap items-center gap-2">
                <DateRangePicker.Input type="start" name="from" aria-label="From" />
                <DateRangePicker.Input type="end" name="to" aria-label="To" />
                <DateRangePicker.Trigger />
            </div>
        </div>
        <DateRangePicker.Content>
            <DateRangePicker.Calendar />
        </DateRangePicker.Content>
    </DateRangePicker.Root>
    <p class="text-sm text-foreground-muted">
        {value ? `From ${value[0]} to ${value[1]}` : 'No range'}. Changed {changes} times. Last
        closed by {lastClose}.
    </p>
</div>
