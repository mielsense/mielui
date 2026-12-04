<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { CommandSeparator } from '@ui-sdk/svelte/command';
    import type { Snippet } from 'svelte';

    type Props = {
        children?: Snippet;
        class?: string;
    };

    let { children, class: className, ...rest }: Props = $props();
</script>

<CommandSeparator {...rest} data-ui="menu-separator" class={cn(className, 'mielui-menu-separator')}>
    {@render children?.()}
</CommandSeparator>
