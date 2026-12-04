<script lang="ts">
    import { Tick02Icon as Check } from '@hugeicons/core-free-icons';
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { MenuCheckboxItem } from '@ui-sdk/svelte/menu';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import { buttonAttributes } from '../_internal/button-attributes';
    import type { ContextMenuCheckboxItemProps } from '.';
    import { getContextMenuContext } from './context';

    let {
        children,
        class: className,
        disabled = false,
        element = $bindable(),
        onclick,
        onkeydown,
        inset = false,
        callback,
        checked = $bindable(),
        value,
        ...rest
    }: ContextMenuCheckboxItemProps = $props();

    const menu = getContextMenuContext();
    const resolvedChecked = $derived(checked ?? menu.checkedItems.get(value) ?? false);

    function updateChecked(next: boolean) {
        menu.checkedItems.set(value, next);
        checked = next;
    }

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
    checked={resolvedChecked}
    closeOnSelect
    onCheckedChange={(next) => {
        updateChecked(next);
        callback?.();
    }}
    {value}
    disabled={disabled ?? undefined}
>
    {#snippet render({ props })}
        <Button
            bind:element
            {...buttonAttributes(rest)}
            {...props}
            data-collection-item
            class={cn(className, 'mielui-menu-item flex-row text-sm', inset && 'ps-8')}
            unstyled
        >
            <span class="grid size-4 shrink-0 place-items-center" aria-hidden="true">
                {#if resolvedChecked}
                    <HugeiconsIcon icon={Check} size={13} strokeWidth={2.25} />
                {/if}
            </span>
            {@render children?.()}
        </Button>
    {/snippet}
</MenuCheckboxItem>
