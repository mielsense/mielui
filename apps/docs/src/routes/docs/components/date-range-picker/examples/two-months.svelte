<script lang="ts">
    import * as DateRangePicker from '@mielui/svelte/components/date-range-picker';
</script>

<DateRangePicker.Root months={2} pageBy="page" defaultMonth="2026-09">
    <div class="grid w-full max-w-lg gap-2">
        <DateRangePicker.Label>Booking dates</DateRangePicker.Label>
        <div class="flex flex-wrap items-center gap-2">
            <DateRangePicker.Input type="start" name="arrival" aria-label="Arrival" />
            <DateRangePicker.Input type="end" name="departure" aria-label="Departure" />
            <DateRangePicker.Trigger />
        </div>
    </div>
    <DateRangePicker.Content>
        <DateRangePicker.Calendar />
    </DateRangePicker.Content>
</DateRangePicker.Root>
