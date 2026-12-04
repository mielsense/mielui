<script lang="ts">
    import * as Combobox from '@mielui/svelte/components/combobox';

    let {
        onApple = () => {},
        onBanana = () => {},
        onCherry = () => {},
        searchPlacement = 'trigger',
        appearance = 'button',
        disabled = false,
        name,
        onopen
    }: {
        onApple?: () => void;
        onBanana?: () => void;
        onCherry?: () => void;
        searchPlacement?: 'trigger' | 'menu';
        appearance?: 'button' | 'input';
        disabled?: boolean;
        name?: string;
        onopen?: () => void;
    } = $props();
</script>

<Combobox.Root>
    <Combobox.Trigger
        {searchPlacement}
        {appearance}
        {disabled}
        {name}
        {onopen}
        placeholder="Search fruits"
        data-testid="combobox-trigger"
    />
    <Combobox.Content>
        <Combobox.Results>
            <Combobox.Item value="apple" label="Apple" callback={onApple} />
            <Combobox.Item value="banana" label="Banana" callback={onBanana} />
            <Combobox.Item value="cherry" label="Cherry" callback={onCherry} />
        </Combobox.Results>
    </Combobox.Content>
</Combobox.Root>
