<script lang="ts">
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { MenuItem } from '@ui-sdk/svelte/menu';
    import { buttonAttributes } from '../_internal/button-attributes';
    import type { ContextMenuItemProps } from '.';

    let {
        children,
        class: className,
        disabled = false,
        element = $bindable(),
        onclick,
        onkeydown,
        inset = false,
        callback,
        variant,
        ...rest
    }: ContextMenuItemProps = $props();

    const handlers = $derived(
        buttonAttributes({
            onclick,
            onkeydown
        })
    );
</script>

<MenuItem
    onclick={handlers.onclick}
    onkeydown={handlers.onkeydown}
    disabled={disabled ?? undefined}
    destructive={variant === 'destructive'}
    onSelect={() => {
        callback?.();
    }}
>
    {#snippet render({ props })}
        <Button
            bind:element
            {...buttonAttributes(rest)}
            {...props}
            data-collection-item
            class={cn(
                className,
                'mielui-menu-item flex-row text-sm',
                inset && 'ps-8',
                variant === 'destructive' && 'text-[var(--mielui-error-text)]'
            )}
            unstyled
        >
            {@render children?.()}
        </Button>
    {/snippet}
</MenuItem>
