<script lang="ts">
    import * as DateRangePicker from '@mielui/svelte/components/date-range-picker';

    const weekends = { weekday: [0, 6] };
</script>

<div class="w-full max-w-lg">
    <DateRangePicker.Root defaultMonth="2026-09" unavailable={weekends}>
        <div class="grid gap-2">
            <DateRangePicker.Label>Time off</DateRangePicker.Label>
            <div class="flex flex-wrap items-center gap-2">
                <DateRangePicker.Input type="start" name="first" aria-label="First day" />
                <DateRangePicker.Input type="end" name="last" aria-label="Last day" />
                <DateRangePicker.Trigger />
            </div>
            <p class="text-sm text-foreground-muted">Pick weekdays within one week.</p>
        </div>
        <DateRangePicker.Content>
            <DateRangePicker.Calendar />
        </DateRangePicker.Content>
    </DateRangePicker.Root>
</div>
