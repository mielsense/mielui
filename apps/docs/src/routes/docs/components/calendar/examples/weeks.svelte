<script lang="ts">
    import * as Calendar from '@mielui/svelte/components/calendar';
</script>

<Calendar.Root
    defaultMonth="2026-02"
    months={2}
    pageBy="page"
    weekStartsOn={1}
    weekdayFormat="narrow"
    fixedWeeks={false}
/>
