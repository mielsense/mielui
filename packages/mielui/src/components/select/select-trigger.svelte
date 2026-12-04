<script lang="ts">
    import { ArrowDown01Icon as ChevronDown } from '@hugeicons/core-free-icons';
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { SelectTrigger } from '@ui-sdk/svelte/select';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import { buttonAttributes } from '../_internal/button-attributes';
    import { inheritsVariantText } from '../button/variants';
    import type { SelectTriggerProps } from '.';
    import { getSelectContext } from './context';
    import SelectValue from './select-value.svelte';

    const context = getSelectContext();

    let {
        children,
        class: className,
        variant = 'outline',
        element = $bindable(),
        onopen,
        onclick,
        disabled,
        ...rest
    }: SelectTriggerProps = $props();
    const inheritsText = $derived(inheritsVariantText(variant));
    const labelledBy = $derived(
        rest['aria-labelledby'] ?? (rest['aria-label'] ? undefined : `${context.id}-value`)
    );
    const triggerId = $derived(rest.id ?? `${context.id}-trigger`);

    $effect.pre(() => {
        context.triggerId = triggerId;
    });
    $effect(() => {
        context.onTriggerOpen = onopen;
        return () => {
            context.onTriggerOpen = undefined;
        };
    });
</script>

<SelectTrigger
    id={triggerId}
    aria-labelledby={labelledBy}
    disabled={disabled ?? undefined}
    onclick={buttonAttributes({ onclick }).onclick}
>
    {#snippet render({ props, state })}
        <Button
            bind:element
            {...buttonAttributes(rest)}
            {...props}
            {variant}
            class={cn(
                className,
                'flex flex-row items-center justify-between',
                variant === 'outline' &&
                    'px-[calc(var(--spacing)*3.5)] [font-weight:var(--font-weight-body)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-field)] focus-visible:border-primary data-open:border-[var(--color-border-strong)] data-open:bg-[var(--color-field)] aria-invalid:border-error aria-invalid:focus-visible:shadow-[0_0_0_calc(var(--border-size)*3)_color-mix(in_srgb,var(--color-error)_30%,transparent)]'
            )}
        >
            <div
                id={`${context.id}-value`}
                class={cn(
                    'flex min-w-0 flex-1 items-center gap-2 overflow-hidden pe-2 text-start leading-normal [&_svg]:shrink-0',
                    inheritsText
                        ? 'text-inherit [&_[data-ui=select-value]]:text-inherit [&_[data-ui=select-value][data-placeholder]]:opacity-75'
                        : state.placeholder
                          ? 'text-foreground-muted'
                          : 'text-foreground'
                )}
            >
                {#if children}
                    {@render children()}
                {:else}
                    <SelectValue />
                {/if}
            </div>
            <HugeiconsIcon
                icon={ChevronDown}
                aria-hidden="true"
                class={cn(
                    'shrink-0 transition-transform [transition-duration:var(--motion-duration-flick)] ease-[var(--ease-spring-flick)] motion-reduce:transition-none',
                    inheritsText ? 'text-inherit opacity-75' : 'text-foreground-muted',
                    state.open && 'rotate-180'
                )}
            />
        </Button>
    {/snippet}
</SelectTrigger>
