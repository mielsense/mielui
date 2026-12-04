<script lang="ts">
    import * as Select from '@mielui/svelte/components/select';

    let { type = 'single' }: { type?: 'single' | 'multiple' } = $props();
</script>

<Select.Root {type}>
    <Select.Trigger aria-label="Region">
        <Select.Value placeholder="Pick a region" />
    </Select.Trigger>
    <Select.Content>
        <Select.Item value="us">
            <span aria-hidden="true">●</span>
            United States
        </Select.Item>
        <Select.Item value="eu">
            <span aria-hidden="true">●</span>
            Europe
        </Select.Item>
    </Select.Content>
</Select.Root>
