<script lang="ts">
    import type { ChartLineProps } from '.';
    import Path from './path.svelte';

    let { ...rest }: ChartLineProps = $props();
</script>

<Path {...rest} />
