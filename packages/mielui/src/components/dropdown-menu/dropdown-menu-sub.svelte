<script lang="ts">
    import { MenuSub } from '@ui-sdk/svelte/menu';
    import type { DropdownMenuSubProps } from '.';
    import { type DropdownMenuSubContext, setDropdownMenuSubContext } from './context';

    let { children }: DropdownMenuSubProps = $props();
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
