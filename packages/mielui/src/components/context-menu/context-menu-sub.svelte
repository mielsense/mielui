<script lang="ts">
    import { MenuSub } from '@ui-sdk/svelte/menu';
    import type { Snippet } from 'svelte';

    let { children }: { children?: Snippet } = $props();
</script>

<MenuSub> {@render children?.()} </MenuSub>
