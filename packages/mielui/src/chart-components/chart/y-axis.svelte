<script lang="ts">
    import type { ChartYAxisProps } from '.';
    import Axis from './axis.svelte';

    let { ...rest }: ChartYAxisProps = $props();
</script>

<Axis axis="y" {...rest} />
