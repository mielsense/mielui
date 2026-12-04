<script lang="ts">
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { MenuRadioItem } from '@ui-sdk/svelte/menu';
    import { buttonAttributes } from '../_internal/button-attributes';
    import type { DropdownMenuRadioItemProps } from '.';

    let {
        children,
        class: className,
        disabled = false,
        element = $bindable(),
        onclick,
        onkeydown,
        value,
        ...rest
    }: DropdownMenuRadioItemProps = $props();

    const handlers = $derived(
        buttonAttributes({
            onclick,
            onkeydown
        })
    );
</script>

<MenuRadioItem
    onclick={handlers.onclick}
    onkeydown={handlers.onkeydown}
    {value}
    disabled={disabled ?? undefined}
    closeOnSelect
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
                    <span class="size-1.5 rounded-full bg-current"></span>
                {/if}
            </span>
            {@render children?.()}
        </Button>
    {/snippet}
</MenuRadioItem>
