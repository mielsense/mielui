<script lang="ts">
    import { MenuSub } from '@ui-sdk/svelte/menu';
    import type { ContextMenuSubProps } from '.';

    let { children }: ContextMenuSubProps = $props();
</script>

<MenuSub> {@render children?.()} </MenuSub>
