<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { CommandSeparator } from '@ui-sdk/svelte/command';
    import type { CommandSeparatorProps } from '.';

    let { children, class: className, ...rest }: CommandSeparatorProps = $props();
</script>

<CommandSeparator {...rest} data-ui="menu-separator" class={cn(className, 'mielui-menu-separator')}>
    {@render children?.()}
</CommandSeparator>
