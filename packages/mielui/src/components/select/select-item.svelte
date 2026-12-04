<script lang="ts">
    import { Tick02Icon as Check } from '@hugeicons/core-free-icons';
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { SelectItem } from '@ui-sdk/svelte/select';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import { buttonAttributes } from '../_internal/button-attributes';
    import type { SelectItemProps } from '.';

    let {
        children,
        class: className,
        value,
        label,
        onclick,
        onkeydown,
        disabled,
        element = $bindable(),
        ...rest
    }: SelectItemProps = $props();

    const handlers = $derived(
        buttonAttributes({
            onclick,
            onkeydown
        })
    );
</script>

<SelectItem
    onclick={handlers.onclick}
    onkeydown={handlers.onkeydown}
    {value}
    label={label || undefined}
    disabled={disabled ?? undefined}
>
    {#snippet render({ props, state })}
        <Button
            bind:element
            {...buttonAttributes(rest)}
            {...props}
            data-collection-item
            data-collection-active={state.selected}
            disabled={disabled ?? undefined}
            unstyled
            class={cn(
                className,
                'mielui-menu-item',
                state.selected
                    ? '[font-weight:var(--font-weight-label)]'
                    : '[font-weight:var(--font-weight-body)]'
            )}
        >
            {@render children?.()}
            {#if state.selected}
                <span aria-hidden="true" class="ms-auto ps-2 text-foreground-muted">
                    <HugeiconsIcon icon={Check} />
                </span>
            {/if}
        </Button>
    {/snippet}
</SelectItem>
