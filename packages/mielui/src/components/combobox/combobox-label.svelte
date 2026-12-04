<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import type { ComboboxLabelProps } from '.';

    let { children, class: className }: ComboboxLabelProps = $props();
</script>

<p data-ui="menu-label" class={cn(className, 'mielui-menu-label')}>
    {@render children?.()}
</p>
