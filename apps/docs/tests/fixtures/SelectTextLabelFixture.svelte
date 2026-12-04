<script lang="ts">
    import * as Select from '@mielui/svelte/components/select';

    let {
        type = 'single',
        onSingleChange,
        onMultipleChange
    }: {
        type?: 'single' | 'multiple';
        onSingleChange?: (value: string) => void;
        onMultipleChange?: (value: string[]) => void;
    } = $props();
</script>

{#snippet parts()}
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
{/snippet}

{#if type === 'multiple'}
    <Select.Root type="multiple" onValueChange={onMultipleChange}> {@render parts()} </Select.Root>
{:else}
    <Select.Root onValueChange={onSingleChange}> {@render parts()} </Select.Root>
{/if}
