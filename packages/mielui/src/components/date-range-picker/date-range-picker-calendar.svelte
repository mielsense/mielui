<script lang="ts">
    import type { ComponentProps } from 'svelte';
    import Calendar from '../date-picker/date-picker-calendar.svelte';

    let { element = $bindable(null), ...rest }: ComponentProps<typeof Calendar> = $props();
</script>

<Calendar {...rest} bind:element data-ui="date-range-picker-calendar" />
