<script lang="ts">
    import * as Command from '@mielui/svelte/components/command';

    const names = ['Profile', 'Settings', 'Open file', 'Save file', 'Toggle sidebar', 'Sign out'];
</script>

<Command.Root open>
    <Command.Content>
        <Command.Search placeholder="Search commands" />
        <Command.Results>
            <Command.Group heading="Commands">
                {#each names as name (name)}
                    <Command.Item {name}>{name}</Command.Item>
                {/each}
            </Command.Group>
        </Command.Results>
    </Command.Content>
</Command.Root>
