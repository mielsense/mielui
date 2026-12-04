<script lang="ts">
    import { MenuContextTrigger } from '@ui-sdk/svelte/menu';
    import type { ContextMenuTriggerProps } from '.';

    let { class: className, children, ...rest }: ContextMenuTriggerProps = $props();
</script>

<MenuContextTrigger {...rest} class={className} tabindex={0}>
    {@render children?.()}
</MenuContextTrigger>
