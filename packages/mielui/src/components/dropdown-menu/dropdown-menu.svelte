<script lang="ts">
    import { Menu } from '@ui-sdk/svelte/menu';
    import type { DropdownMenuProps } from '.';
    import { type DropdownMenuContext, setDropdownMenuContext } from './context';

    let { children, open = $bindable(false), onOpenChange }: DropdownMenuProps = $props();

    const menu = $state<DropdownMenuContext>({
        content: {
            allowClickOutside: true,
            focusTrap: false,
            lockScroll: false
        }
    });
    setDropdownMenuContext(menu);

    const modal = $derived(menu.content.focusTrap || menu.content.lockScroll ? true : 'pointer');
</script>

<Menu
    bind:open
    {modal}
    onOpenChange={(next, details) => {
        if (!next && details.reason === 'outside-press' && !menu.content.allowClickOutside) {
            details.cancel();
            return;
        }
        if (next) {
            menu.beforeOpen?.();
        }

        onOpenChange?.(next);
    }}
>
    {@render children?.()}
</Menu>
