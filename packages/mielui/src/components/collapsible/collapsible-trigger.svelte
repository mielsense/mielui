<script lang="ts">
    import { cn, pressable } from '@mielui/svelte/utils';
    import { CollapsibleTrigger } from '@ui-sdk/svelte/collapsible';
    import { disclosureTrigger } from '../_internal/disclosure/variants';
    import type { CollapsibleTriggerProps } from '.';

    let { class: className, children, ...rest }: CollapsibleTriggerProps = $props();
</script>

<CollapsibleTrigger {...rest}>
    {#snippet render({ props, state })}
        <button
            {...props}
            type="button"
            disabled={state.disabled}
            {@attach pressable}
            data-ui="collapsible-trigger"
            class={cn(
                className,
                '[font-size:var(--font-size-body)] font-medium text-foreground',
                disclosureTrigger({ layout: 'inline' })
            )}
        >
            {@render children?.()}
        </button>
    {/snippet}
</CollapsibleTrigger>
