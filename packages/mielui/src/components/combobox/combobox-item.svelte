<script lang="ts">
    import { Tick02Icon as Check } from '@hugeicons/core-free-icons';
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { ComboboxItem } from '@ui-sdk/svelte/combobox';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import { buttonAttributes } from '../_internal/button-attributes';
    import type { ComboboxItemProps } from '.';
    import { getComboboxContext } from './context';
    import type { RegisteredComboboxItem } from './controller.svelte';

    const context = getComboboxContext();
    const localId = $props.id();
    const optionId = `combobox-${context.id}-option-${localId}`;

    let {
        label,
        value,
        class: className,
        callback,
        children,
        disabled = false,
        element = $bindable(),
        onclick,
        onkeydown,
        ...rest
    }: ComboboxItemProps = $props();
    const item: RegisteredComboboxItem = {
        id: optionId,
        get value() {
            return value;
        },
        get label() {
            return label;
        },
        get callback() {
            return callback;
        },
        get ref() {
            return element;
        },
        get disabled() {
            return disabled ?? false;
        }
    };
    const visible = $derived(context.matches(value));
    const handlers = $derived(
        buttonAttributes({
            onclick,
            onkeydown
        })
    );

    $effect(() => {
        return context.register(item);
    });
</script>

<div
    data-ui="combobox-result"
    data-visible={visible}
    aria-hidden={!visible || undefined}
    inert={!visible}
    class="grid"
    style:grid-template-rows={visible ? '1fr' : '0fr'}
>
    <div class="min-h-0 overflow-hidden">
        <ComboboxItem
            onclick={handlers.onclick}
            onkeydown={handlers.onkeydown}
            {value}
            {label}
            disabled={disabled ?? undefined}
        >
            {#snippet render({ props, state })}
                <Button
                    bind:element
                    {...buttonAttributes(rest)}
                    {...props}
                    disabled={disabled || !visible}
                    data-collection-item
                    data-collection-active={state.highlighted}
                    data-value={value}
                    tabindex={-1}
                    class={cn(
                        className,
                        'mielui-menu-item flex-row gap-3 overflow-hidden text-sm',
                        state.selected
                            ? '[font-weight:var(--font-weight-label)]'
                            : '[font-weight:var(--font-weight-body)]'
                    )}
                    unstyled
                >
                    {#if children}
                        {@render children()}
                    {:else}
                        {label}
                    {/if}
                    {#if state.selected}
                        <span aria-hidden="true" class="ms-auto text-foreground-muted">
                            <HugeiconsIcon icon={Check} />
                        </span>
                    {/if}
                </Button>
            {/snippet}
        </ComboboxItem>
    </div>
</div>
