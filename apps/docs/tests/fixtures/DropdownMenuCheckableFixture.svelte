<script lang="ts">
    import * as DropdownMenu from '@mielui/svelte/components/dropdown-menu';

    let statusBar = $state(false);
    let position = $state('top');
</script>

<DropdownMenu.Root>
    <DropdownMenu.Trigger>
        <span data-testid="dropdown-trigger">Open menu</span>
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
        <DropdownMenu.CheckboxItem bind:checked={statusBar} data-testid="checkbox-item">
            Status bar
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.RadioGroup bind:value={position}>
            <DropdownMenu.RadioItem value="top" data-testid="radio-top">Top</DropdownMenu.RadioItem>
            <DropdownMenu.RadioItem value="bottom" data-testid="radio-bottom">
                Bottom
            </DropdownMenu.RadioItem>
        </DropdownMenu.RadioGroup>
    </DropdownMenu.Content>
</DropdownMenu.Root>

<button
    type="button"
    data-testid="external-reset"
    onclick={() => {
        statusBar = false;
        position = 'top';
    }}
>
    Reset from outside
</button>
