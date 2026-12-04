<script lang="ts">
    import type { ComponentProps } from 'svelte';
    import Trigger from '../date-picker/date-picker-trigger.svelte';

    let { element = $bindable(null), ...rest }: ComponentProps<typeof Trigger> = $props();
</script>

<Trigger {...rest} bind:element data-ui="date-range-picker-trigger" />
