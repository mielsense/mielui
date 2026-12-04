<script lang="ts">
    import { cn, pressable } from '@mielui/svelte/utils';
    import { Radio } from '@ui-sdk/svelte/radio';
    import type { RadioGroupItemProps } from '.';
    import { getRadioGroupContext } from './context';

    let {
        class: className,
        value,
        disabled,
        label,
        description,
        id,
        ...rest
    }: RadioGroupItemProps = $props();

    const context = getRadioGroupContext();
    const isDisabled = $derived(disabled || context.disabled);
    const generatedId = $props.id();
    const controlId = $derived(id ?? generatedId);
    const descriptionId = $derived(description ? `${controlId}-description` : undefined);
    const describedBy = $derived(
        [rest['aria-describedby'], descriptionId].filter(Boolean).join(' ') || undefined
    );
</script>

<label
    for={controlId}
    class={cn(
        className,
        'flex min-h-[var(--size-touch)] gap-2.5 md:min-h-0',
        description ? 'items-start' : 'items-center',
        isDisabled
            ? 'cursor-not-allowed opacity-[var(--opacity-disabled)]'
            : 'cursor-[var(--ui-cursor-interactive)]'
    )}
>
    <Radio {...rest} {value} {disabled} id={controlId} aria-describedby={describedBy}>
        {#snippet render({ props, state })}
            <button
                {...props}
                type="button"
                {@attach pressable}
                data-ui="radio-group-item"
                class={cn(
                    'mielui-press mt-px flex size-[calc(var(--size-hairline)*9)] shrink-0 items-center justify-center rounded-full border-[length:var(--border-size)] bg-origin-border outline-none transition-[background-color,border-color,box-shadow,transform,scale] [transition-duration:var(--motion-duration-press)] ease-[var(--ease-press)] motion-reduce:transition-none aria-invalid:border-[var(--color-error)]',
                    state.checked
                        ? 'mielui-glow [--mielui-glow-color:color-mix(in_oklab,var(--color-primary)_92%,var(--color-foreground))] dark:[--mielui-glow-color:var(--color-primary)] [--mielui-glow-light:0.3] border-transparent shadow-[var(--mielui-glow-shadow)] focus-visible:shadow-[var(--focus-ring),var(--mielui-glow-shadow)]'
                        : 'border-[var(--mielui-control-border)] bg-[var(--color-field)] focus-visible:shadow-[var(--focus-ring)]',
                    !state.disabled &&
                        !state.checked &&
                        'hover:border-[color-mix(in_oklab,var(--color-foreground)_45%,var(--color-card))]'
                )}
            >
                <span
                    class={cn(
                        'size-[calc(var(--size-hairline)*3)] rounded-full bg-[var(--color-on-primary)] transition-[opacity,scale] [transition-duration:var(--motion-duration-press)] ease-[var(--ease-press)] motion-reduce:transition-none',
                        state.checked ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
                    )}
                ></span>
            </button>
        {/snippet}
    </Radio>
    {#if label || description}
        <span class="flex flex-col gap-0.5 leading-tight">
            {#if label}
                <span
                    class="[font-size:var(--font-size-label)] [font-weight:var(--font-weight-label)] [letter-spacing:var(--tracking-label)] text-foreground"
                >
                    {label}
                </span>
            {/if}
            {#if description}
                <span
                    id={descriptionId}
                    class="[font-size:var(--font-size-body)] [font-weight:var(--font-weight-body)] [letter-spacing:var(--tracking-body)] text-foreground-muted"
                >
                    {description}
                </span>
            {/if}
        </span>
    {/if}
</label>
