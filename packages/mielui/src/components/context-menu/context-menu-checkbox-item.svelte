<script lang="ts">
    import { Tick02Icon as Check } from '@hugeicons/core-free-icons';
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { MenuCheckboxItem } from '@ui-sdk/svelte/menu';
    import { untrack } from 'svelte';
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
        checked = $bindable(false),
        value,
        ...rest
    }: ContextMenuCheckboxItemProps = $props();
    const { state: menuState } = getContextMenuContext();
    let internalChecked = $state(untrack(() => menuState.checkboxItems.get(value) ?? checked));
    let syncedChecked = $state(untrack(() => checked));

    $effect(() => {
        if (checked !== syncedChecked) {
            syncedChecked = checked;
            internalChecked = checked;
        }
        menuState.checkboxItems.set(value, internalChecked);
    });

    function updateChecked(next: boolean) {
        internalChecked = next;
        checked = next;
        syncedChecked = next;
        menuState.checkboxItems.set(value, next);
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
    checked={internalChecked}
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
                {#if internalChecked}
                    <HugeiconsIcon icon={Check} size={13} strokeWidth={2.25} />
                {/if}
            </span>
            {@render children?.()}
        </Button>
    {/snippet}
</MenuCheckboxItem>
