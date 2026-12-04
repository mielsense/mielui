<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import type { DropdownMenuLabelProps } from '.';

    let { children, class: className, ...rest }: DropdownMenuLabelProps = $props();
</script>

<p {...rest} data-ui="menu-label" class={cn(className, 'mielui-menu-label')}>
    {@render children?.()}
</p>
