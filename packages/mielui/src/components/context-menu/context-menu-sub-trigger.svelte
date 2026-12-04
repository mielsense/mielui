<script lang="ts">
    import { ArrowRight01Icon as ChevronRight } from '@hugeicons/core-free-icons';
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { MenuSubTrigger } from '@ui-sdk/svelte/menu';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import type { ContextMenuSubTriggerProps } from '.';

    let {
        class: className,
        children,
        inset = false,
        ...rest
    }: ContextMenuSubTriggerProps = $props();
</script>

<MenuSubTrigger {...rest}>
    {#snippet render({ props })}
        <Button
            {...props}
            data-collection-item
            class={cn(className, 'mielui-menu-item', inset && 'ps-8')}
            unstyled
        >
            <span class="min-w-0 flex-1 text-start">{@render children?.()}</span>
            <HugeiconsIcon
                icon={ChevronRight}
                class="ms-2 shrink-0 text-foreground-muted rtl:rotate-180"
                size={16}
            />
        </Button>
    {/snippet}
</MenuSubTrigger>
