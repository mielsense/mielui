<script lang="ts">
    import * as RangeCalendar from '@mielui/svelte/components/range-calendar';

    let value = $state<[string, string] | null>(null);
</script>

<RangeCalendar.Root
    bind:value
    defaultMonth="2026-09"
    min="2026-09-01"
    max="2026-09-30"
    minDays={2}
    maxDays={7}
>
    <RangeCalendar.Header>
        <RangeCalendar.Heading />
    </RangeCalendar.Header>
    <RangeCalendar.Month />
</RangeCalendar.Root>
