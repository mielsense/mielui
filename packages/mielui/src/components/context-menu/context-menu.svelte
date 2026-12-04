<script lang="ts">
    import { Menu } from '@ui-sdk/svelte/menu';
    import type { ContextMenuProps } from '.';
    import { setContextMenuContext } from './context';

    let { children, open = $bindable(false), onOpenChange }: ContextMenuProps = $props();
    setContextMenuContext({
        checkedItems: new Map()
    });
</script>

<Menu bind:open {onOpenChange}> {@render children?.()} </Menu>
