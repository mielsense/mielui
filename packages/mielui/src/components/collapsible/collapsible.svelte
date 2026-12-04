<script lang="ts">
    import { Collapsible as CollapsiblePrimitive } from '@ui-sdk/svelte/collapsible';
    import type { CollapsibleProps } from '.';

    let { open = $bindable(false), children, disabled = false }: CollapsibleProps = $props();
</script>

<CollapsiblePrimitive bind:open {disabled}>
    {#snippet render()}
        {@render children?.()}
    {/snippet}
</CollapsiblePrimitive>
