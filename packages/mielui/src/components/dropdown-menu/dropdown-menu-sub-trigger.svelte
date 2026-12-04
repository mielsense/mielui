<script lang="ts">
    import { ArrowRight01Icon as ChevronRight } from '@hugeicons/core-free-icons';
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { MenuSubTrigger } from '@ui-sdk/svelte/menu';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import type { DropdownMenuSubTriggerProps } from '.';
    import { getDropdownMenuSubContext } from './context';

    let {
        class: className,
        children,
        element = $bindable(),
        onopen,
        disabled,
        ...rest
    }: DropdownMenuSubTriggerProps = $props();

    const menu = getDropdownMenuSubContext();

    $effect(() => {
        const beforeOpen = onopen;

        menu.beforeOpen = beforeOpen;

        return () => {
            if (menu.beforeOpen === beforeOpen) {
                menu.beforeOpen = undefined;
            }
        };
    });
</script>

<MenuSubTrigger {...rest} disabled={disabled ?? undefined}>
    {#snippet render({ props })}
        <Button
            bind:element
            {...props}
            data-collection-item
            class={cn(className, 'mielui-menu-item')}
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
