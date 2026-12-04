<script lang="ts">
    import { ArrowDown01Icon as ChevronDown } from '@hugeicons/core-free-icons';
    import type { ButtonVariant } from '@mielui/svelte/components/button';
    import { Button } from '@mielui/svelte/components/button';
    import type * as Popover from '@mielui/svelte/components/popover';
    import { cn } from '@mielui/svelte/utils';
    import { MenuTrigger } from '@ui-sdk/svelte/menu';
    import type { Snippet } from 'svelte';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import { getDropdownMenuContext } from './context';

    type Props = {
        children: Snippet;
        class?: string;
        variant?: ButtonVariant;
    } & Omit<Popover.PopoverTriggerProps, 'children' | 'class' | 'variant'>;

    let {
        children,
        class: className,
        variant,
        size,
        unstyled,
        icon = false,
        element = $bindable(),
        onopen,
        disabled,
        ...rest
    }: Props = $props();

    const menu = getDropdownMenuContext();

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

<MenuTrigger {...rest} disabled={disabled ?? undefined}>
    {#snippet render({ props, state })}
        <Button bind:element {...props} class={className} {variant} {size} {unstyled}>
            {@render children?.()}
            {#if icon}
                <HugeiconsIcon
                    icon={ChevronDown}
                    aria-hidden="true"
                    class={cn(
                        'shrink-0 text-foreground-muted transition-transform [transition-duration:var(--motion-duration-flick)] ease-[var(--ease-spring-flick)] motion-reduce:transition-none',
                        state.open && 'rotate-180'
                    )}
                />
            {/if}
        </Button>
    {/snippet}
</MenuTrigger>
