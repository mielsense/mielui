<script lang="ts">
    import * as Calendar from '@mielui/svelte/components/calendar';
</script>

<Calendar.Root
    defaultMonth="2026-09"
    min="2026-09-17"
    max="2026-09-30"
    unavailable={{ weekday: [0, 6] }}
/>
