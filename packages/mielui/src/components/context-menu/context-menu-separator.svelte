<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { MenuSeparator } from '@ui-sdk/svelte/menu';
    import type { ContextMenuSeparatorProps } from '.';

    let { children, class: className, ...rest }: ContextMenuSeparatorProps = $props();
</script>

<MenuSeparator {...rest} data-ui="menu-separator" class={cn(className, 'mielui-menu-separator')}>
    {@render children?.()}
</MenuSeparator>
