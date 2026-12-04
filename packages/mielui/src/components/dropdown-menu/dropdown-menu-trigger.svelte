<script lang="ts">
    import { ArrowDown01Icon as ChevronDown } from '@hugeicons/core-free-icons';
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { MenuTrigger } from '@ui-sdk/svelte/menu';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import type { DropdownMenuTriggerProps } from '.';
    import { getDropdownMenuContext } from './context';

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
    }: DropdownMenuTriggerProps = $props();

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
