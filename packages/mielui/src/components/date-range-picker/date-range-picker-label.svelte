<script lang="ts">
    import type { ComponentProps } from 'svelte';
    import Label from '../date-picker/date-picker-label.svelte';

    let { element = $bindable(null), ...rest }: ComponentProps<typeof Label> = $props();
</script>

<Label {...rest} bind:element data-ui="date-range-picker-label" />
