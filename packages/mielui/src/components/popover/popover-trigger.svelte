<script lang="ts">
    import { ArrowDown01Icon as ChevronDown } from '@hugeicons/core-free-icons';
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { PopoverTrigger } from '@ui-sdk/svelte/popover';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import { buttonAttributes } from '../_internal/button-attributes';
    import type { PopoverTriggerProps } from '.';
    import { getPopoverContext } from './context';

    const context = getPopoverContext();

    let {
        children,
        icon = false,
        element = $bindable(),
        class: className,
        onclick,
        onopen,
        disabled,
        ...rest
    }: PopoverTriggerProps = $props();
</script>

<PopoverTrigger
    disabled={disabled ?? undefined}
    onclick={(event) => {
        onclick?.(event);
        if (!event.defaultPrevented && !context.open) {
            onopen?.();
        }
    }}
>
    {#snippet render({ props, state })}
        <Button bind:element {...buttonAttributes(rest)} {...props} class={className}>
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
</PopoverTrigger>
