<script lang="ts">
    import { Calendar03Icon } from '@hugeicons/core-free-icons';
    import { cn, type WithElement } from '@mielui/svelte/utils';
    import { DatePickerTrigger } from '@ui-sdk/svelte/date-picker';
    import type { HTMLButtonAttributes } from 'svelte/elements';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import { button } from '../button/variants';
    import { getDatePickerContext } from './context';
    import { dateTriggerClasses } from './variants';

    let {
        class: className,
        children,
        disabled = false,
        element = $bindable(null),
        'aria-label': ariaLabel,
        ...rest
    }: WithElement<Omit<HTMLButtonAttributes, 'type'>, HTMLButtonElement> = $props();
    const context = getDatePickerContext();
    const label = $derived(ariaLabel ?? (children ? undefined : context.labels.trigger));
</script>

<DatePickerTrigger {...rest} aria-label={label} disabled={disabled || undefined}>
    {#snippet render({ props })}
        <button
            data-ui="date-picker-trigger"
            {...props}
            type="button"
            bind:this={element}
            class={cn(
                className,
                dateTriggerClasses,
                button({ variant: 'outline', size: children ? 'md' : 'icon' })
            )}
        >
            {#if children}
                {@render children()}
            {:else}
                <HugeiconsIcon icon={Calendar03Icon} size={16} aria-hidden="true" />
            {/if}
        </button>
    {/snippet}
</DatePickerTrigger>
