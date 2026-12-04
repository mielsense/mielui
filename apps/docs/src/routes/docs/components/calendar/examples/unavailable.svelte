<script lang="ts">
    import * as Calendar from '@mielui/svelte/components/calendar';

    const booked = ['2026-09-08', '2026-09-09', '2026-09-15', '2026-09-22'];
</script>

<Calendar.Root defaultMonth="2026-09" unavailable={booked} monthFormat="short" />
