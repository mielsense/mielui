<script lang="ts">
    import type { ChartAreaProps } from '.';
    import Path from './path.svelte';

    let { ...rest }: ChartAreaProps = $props();
</script>

<Path {...rest} area />
