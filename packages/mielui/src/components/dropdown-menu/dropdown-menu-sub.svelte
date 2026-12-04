<script lang="ts">
    import { MenuSub } from '@ui-sdk/svelte/menu';
    import type { Snippet } from 'svelte';
    import { type DropdownMenuSubContext, setDropdownMenuSubContext } from './context';

    let { children }: { children?: Snippet } = $props();
    const menu = $state<DropdownMenuSubContext>({});
    setDropdownMenuSubContext(menu);
</script>

<MenuSub
    onOpenChange={(next) => {
        if (next) {
            menu.beforeOpen?.();
        }
    }}
>
    {@render children?.()}
</MenuSub>
