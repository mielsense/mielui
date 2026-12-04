<script lang="ts">
    import { MenuRadioGroup } from '@ui-sdk/svelte/menu';
    import type { DropdownMenuRadioGroupProps } from '.';

    let { value = $bindable(''), onValueChange, children }: DropdownMenuRadioGroupProps = $props();
</script>

<MenuRadioGroup
    value={value === '' ? null : value}
    onValueChange={(next) => {
        value = next;
        onValueChange?.(next);
    }}
>
    {@render children?.()}
</MenuRadioGroup>
