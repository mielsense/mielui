<script lang="ts">
    import { ArrowRight01Icon as ChevronRight } from '@hugeicons/core-free-icons';
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { MenuSubTrigger } from '@ui-sdk/svelte/menu';
    import type { Snippet } from 'svelte';
    import type { HTMLButtonAttributes } from 'svelte/elements';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import { getDropdownMenuSubContext } from './context';

    type SubTriggerProps = {
        /** Additional classes for the element. */
        class?: string;
        /** Content rendered inside. */
        children?: Snippet;
        /** Bindable reference to the DOM element. */
        element?: HTMLButtonElement | HTMLAnchorElement | undefined;
        /** Called when it is clicked or activated. */
        onclick?: (event: MouseEvent) => void;
        /** Called immediately before this trigger opens its submenu. */
        onopen?: () => void;
        /** Inline styles for the element. */
        style?: string;
    } & Pick<HTMLButtonAttributes, 'disabled' | 'id' | 'aria-label'> &
        Partial<Record<`data-${string}`, string | boolean | null>>;

    let {
        class: className,
        children,
        element = $bindable(),
        onopen,
        disabled,
        ...rest
    }: SubTriggerProps = $props();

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
