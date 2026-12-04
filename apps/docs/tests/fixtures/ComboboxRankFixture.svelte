<script lang="ts">
    import * as Combobox from '@mielui/svelte/components/combobox';

    const fruits = [
        { value: 'grapefruit', label: 'Grapefruit' },
        { value: 'apricot', label: 'Apricot' },
        { value: 'pear', label: 'Pear' },
        { value: 'grape', label: 'Grape' },
        { value: 'apple', label: 'Apple' }
    ];
</script>

<Combobox.Root>
    <Combobox.Trigger placeholder="Search fruits" data-testid="combobox-trigger" />
    <Combobox.Content>
        <Combobox.Results>
            {#each fruits as fruit (fruit.value)}
                <Combobox.Item value={fruit.value} label={fruit.label} />
            {/each}
        </Combobox.Results>
    </Combobox.Content>
</Combobox.Root>
