<script lang="ts">
    import * as DropdownMenu from '@mielui/svelte/components/dropdown-menu';
    import * as Tooltip from '@mielui/svelte/components/tooltip';
</script>

<DropdownMenu.Root>
    <Tooltip.Root delay={10}>
        <Tooltip.Trigger>
            {#snippet render({ props })}
                <DropdownMenu.Trigger {...props} data-testid="menu-trigger">
                    Options
                </DropdownMenu.Trigger>
            {/snippet}
        </Tooltip.Trigger>
        <Tooltip.Content>More actions</Tooltip.Content>
    </Tooltip.Root>
    <DropdownMenu.Content>
        <DropdownMenu.Item>
            <span data-testid="menu-item">Rename</span>
        </DropdownMenu.Item>
    </DropdownMenu.Content>
</DropdownMenu.Root>
