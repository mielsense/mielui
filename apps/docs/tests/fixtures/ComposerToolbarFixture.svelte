<script lang="ts">
    import * as Attachment from '@mielui/svelte/components/attachment';
    import * as Composer from '@mielui/svelte/components/composer';
    import * as DropdownMenu from '@mielui/svelte/components/dropdown-menu';
    import * as Select from '@mielui/svelte/components/select';
    import * as Toolbar from '@mielui/svelte/components/toolbar';

    let { onSubmit = () => {} }: { onSubmit?: () => void } = $props();

    let value = $state('Draft the release notes');
    let model = $state('Fast');
</script>

<button type="button">Before</button>
<Attachment.Root>
    <Composer.Root bind:value {onSubmit}>
        <Composer.Input aria-label="Prompt" />
        <Composer.Toolbar>
            <Attachment.Trigger />
            <Select.Root bind:value={model}>
                <Toolbar.Button>
                    {#snippet render({ props })}
                        <Select.Trigger {...props} aria-label="Model">{model}</Select.Trigger>
                    {/snippet}
                </Toolbar.Button>
                <Select.Content>
                    <Select.Item value="Fast">Fast</Select.Item>
                    <Select.Item value="Deep">Deep</Select.Item>
                </Select.Content>
            </Select.Root>
            <DropdownMenu.Root>
                <Toolbar.Button>
                    {#snippet render({ props })}
                        <DropdownMenu.Trigger {...props}>Mode</DropdownMenu.Trigger>
                    {/snippet}
                </Toolbar.Button>
                <DropdownMenu.Content>
                    <DropdownMenu.Item>Plan</DropdownMenu.Item>
                    <DropdownMenu.Item>Build</DropdownMenu.Item>
                </DropdownMenu.Content>
            </DropdownMenu.Root>
            <Composer.Submit />
        </Composer.Toolbar>
    </Composer.Root>
</Attachment.Root>
<button type="button">After</button>
