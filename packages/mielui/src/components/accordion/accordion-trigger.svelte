<script lang="ts">
    import { ArrowDown01Icon as ChevronDown } from '@hugeicons/core-free-icons';
    import { cn, pressable } from '@mielui/svelte/utils';
    import { AccordionHeader, AccordionTrigger } from '@ui-sdk/svelte/accordion';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import {
        DISCLOSURE_ICON_SIZE,
        disclosureChevron,
        disclosureTrigger
    } from '../_internal/disclosure/variants';
    import type { AccordionTriggerProps } from '.';

    let { class: className, children, ...rest }: AccordionTriggerProps = $props();
</script>

<AccordionHeader>
    {#snippet render({ props })}
        <div {...props} role="heading" aria-level={2}>
            <AccordionTrigger {...rest}>
                {#snippet render({ props, state })}
                    <button
                        {...props}
                        type="button"
                        disabled={state.disabled}
                        {@attach pressable}
                        data-ui="accordion-trigger"
                        class={cn(
                            className,
                            'min-h-[var(--size-control-md)] justify-between gap-3 py-1.5 text-[length:var(--font-size-header)] font-medium [letter-spacing:var(--tracking-header)] leading-snug text-foreground',
                            disclosureTrigger({ layout: 'row' })
                        )}
                    >
                        {@render children?.()}
                        <HugeiconsIcon
                            icon={ChevronDown}
                            size={DISCLOSURE_ICON_SIZE}
                            aria-hidden="true"
                            class={cn(disclosureChevron({ open: state.open }))}
                        />
                    </button>
                {/snippet}
            </AccordionTrigger>
        </div>
    {/snippet}
</AccordionHeader>
