<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { MenuSeparator } from '@ui-sdk/svelte/menu';
    import type { Snippet } from 'svelte';

    type Props = {
        children?: Snippet;
        class?: string;
    };

    let { children, class: className, ...rest }: Props = $props();
</script>

<MenuSeparator {...rest} data-ui="menu-separator" class={cn(className, 'mielui-menu-separator')}>
    {@render children?.()}
</MenuSeparator>
