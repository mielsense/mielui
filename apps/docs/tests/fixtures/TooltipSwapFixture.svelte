<script lang="ts">
    import * as Tooltip from '@mielui/svelte/components/tooltip';

    let { label = 'Alpha' }: { label?: string } = $props();
</script>

<Tooltip.Provider delay={10} closeDelay={500}>
    <Tooltip.Root>
        <Tooltip.Trigger data-testid="trigger-a">A</Tooltip.Trigger>
        <Tooltip.Content>{label}</Tooltip.Content>
    </Tooltip.Root>

    <Tooltip.Root>
        <Tooltip.Trigger data-testid="trigger-b">B</Tooltip.Trigger>
        <Tooltip.Content>Bravo</Tooltip.Content>
    </Tooltip.Root>
</Tooltip.Provider>
