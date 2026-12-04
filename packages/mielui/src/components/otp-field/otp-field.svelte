<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { createOTPInputController, OTPInput } from '@ui-sdk/svelte/otp-input';
    import { untrack } from 'svelte';
    import type { OTPFieldCellState, OTPFieldProps } from '.';
    import Cell from './otp-field-cell.svelte';
    import Group from './otp-field-group.svelte';

    let {
        value = $bindable(''),
        element = $bindable(null),
        length = 6,
        class: className,
        children: content,
        pattern = 'digits',
        inputmode,
        autocomplete,
        textalign = 'left',
        disabled,
        readonly,
        required,
        name,
        form,
        pasteTransformer,
        onValueChange,
        onComplete,
        ...rest
    }: OTPFieldProps = $props();

    const controller = createOTPInputController();
    const initialValue = untrack(() => value);
    const count = $derived(Number.isFinite(length) ? Math.max(1, Math.trunc(length)) : 6);
    const invalid = $derived(Boolean(rest['aria-invalid']) && rest['aria-invalid'] !== 'false');
    const normalizedValue = $derived(value.slice(0, count));
    const alignment = {
        left: 'start',
        center: 'center',
        right: 'end'
    } as const;

    $effect(() => {
        if (value !== normalizedValue) {
            value = normalizedValue;
            onValueChange?.(normalizedValue);
        }
    });

    function setValue(next: string) {
        value = next;
    }

    function cellsOf(slots: { char: string | null; active: boolean; hasFakeCaret: boolean }[]) {
        return slots.map(
            (slot, index): OTPFieldCellState => ({
                index,
                char: slot.char,
                isActive: slot.active,
                hasFakeCaret: slot.hasFakeCaret
            })
        );
    }

    function pastedValue(input: HTMLInputElement, text: string) {
        if (text.length >= count) {
            return text;
        }

        const start = input.selectionStart ?? normalizedValue.length;
        const end = input.selectionEnd ?? normalizedValue.length;

        return normalizedValue.slice(0, start) + text + normalizedValue.slice(end);
    }

    function transformPaste(event: ClipboardEvent) {
        const input = event.target;
        const text = event.clipboardData?.getData('text/plain');

        if (!pasteTransformer || !(input instanceof HTMLInputElement) || !text) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();

        if (input.disabled || input.readOnly) {
            return;
        }

        controller.setValue(pastedValue(input, pasteTransformer(text)), {
            reason: 'paste',
            event
        });
    }
</script>

<OTPInput
    {...rest}
    bind:value={() => normalizedValue, setValue}
    defaultValue={initialValue.slice(0, count)}
    maxLength={count}
    {pattern}
    inputMode={inputmode}
    autoComplete={autocomplete}
    textAlign={alignment[textalign]}
    {disabled}
    readOnly={readonly}
    {required}
    {name}
    {form}
    {controller}
    onValueChange={(next) => {
        onValueChange?.(next);
    }}
    onValueCommit={(code) => {
        onComplete?.(code);
    }}
    onpastecapture={transformPaste}
>
    {#snippet render({ props, state, children })}
        <div
            {...props}
            bind:this={element}
            data-ui="otp-field"
            class={cn(
                className,
                'flex items-center gap-2 has-disabled:opacity-[var(--opacity-disabled)]',
                invalid
                    ? '[&_[data-ui=otp-field-cell]]:border-error [&_[data-ui=otp-field-cell][data-active]]:border-error [&_[data-ui=otp-field-cell][data-active]]:shadow-[0_0_0_calc(var(--border-size)*3)_color-mix(in_srgb,var(--color-error)_30%,transparent)]'
                    : '[&:hover:not(:has(:disabled))_[data-ui=otp-field-cell]:not([data-active])]:border-[var(--color-border-strong)]'
            )}
        >
            {@render children?.(state)}
        </div>
    {/snippet}
    {#snippet children(state)}
        {const cells = $derived(cellsOf(state.slots))}
        {#if content}
            {@render content({ cells, isFocused: state.focused })}
        {:else}
            <Group>
                {#each cells as cell (cell.index)}
                    <Cell {cell} />
                {/each}
            </Group>
        {/if}
    {/snippet}
</OTPInput>
