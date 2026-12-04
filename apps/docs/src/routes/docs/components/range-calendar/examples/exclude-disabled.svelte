<script lang="ts">
    import * as RangeCalendar from '@mielui/svelte/components/range-calendar';
</script>

<RangeCalendar.Root defaultMonth="2026-09" unavailable={{ weekday: [0, 6] }} />
