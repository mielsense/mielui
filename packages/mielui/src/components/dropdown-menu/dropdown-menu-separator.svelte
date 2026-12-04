<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { MenuSeparator } from '@ui-sdk/svelte/menu';
    import type { DropdownMenuSeparatorProps } from '.';

    let { children, class: className, ...rest }: DropdownMenuSeparatorProps = $props();
</script>

<MenuSeparator {...rest} data-ui="menu-separator" class={cn(className, 'mielui-menu-separator')}>
    {@render children?.()}
</MenuSeparator>
