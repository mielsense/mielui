<script lang="ts">
    import type { ChartXAxisProps } from '.';
    import Axis from './axis.svelte';

    let { ...rest }: ChartXAxisProps = $props();
</script>

<Axis axis="x" {...rest} />
