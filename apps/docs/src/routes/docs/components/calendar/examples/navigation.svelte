<script lang="ts">
    import * as Calendar from '@mielui/svelte/components/calendar';
</script>

<Calendar.Root defaultMonth="1995-06" min="1930-01-01" max="2030-12-31">
    <Calendar.Header>
        <Calendar.MonthSelect />
        <Calendar.YearSelect />
    </Calendar.Header>
    <Calendar.Month />
</Calendar.Root>
