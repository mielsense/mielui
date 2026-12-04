<script lang="ts">
    import { Tick02Icon as Check } from '@hugeicons/core-free-icons';
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { MenuCheckboxItem } from '@ui-sdk/svelte/menu';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import { buttonAttributes } from '../_internal/button-attributes';
    import type { DropdownMenuCheckboxItemProps } from '.';

    let {
        children,
        class: className,
        disabled = false,
        element = $bindable(),
        onclick,
        onkeydown,
        checked = $bindable(false),
        onCheckedChange,
        ...rest
    }: DropdownMenuCheckboxItemProps = $props();

    const value = $props.id();

    const handlers = $derived(
        buttonAttributes({
            onclick,
            onkeydown
        })
    );
</script>

<MenuCheckboxItem
    onclick={handlers.onclick}
    onkeydown={handlers.onkeydown}
    {value}
    disabled={disabled ?? undefined}
    {checked}
    closeOnSelect
    onCheckedChange={(next) => {
        checked = next;
        onCheckedChange?.(next);
    }}
>
    {#snippet render({ props, state })}
        <Button
            bind:element
            {...buttonAttributes(rest)}
            {...props}
            data-collection-item
            class={cn(className, 'mielui-menu-item flex-row text-sm')}
            unstyled
        >
            <span class="grid size-4 shrink-0 place-items-center" aria-hidden="true">
                {#if state.checked}
                    <HugeiconsIcon icon={Check} size={13} strokeWidth={2.25} />
                {/if}
            </span>
            {@render children?.()}
        </Button>
    {/snippet}
</MenuCheckboxItem>
