<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { CollapsiblePanel } from '@ui-sdk/svelte/collapsible';
    import { disclosurePanel } from '../_internal/disclosure/variants';
    import type { CollapsibleContentProps } from '.';

    let { class: className, children, ...rest }: CollapsibleContentProps = $props();
</script>

<CollapsiblePanel
    {...rest}
    data-ui="collapsible-content"
    class={cn(
        className,
        disclosurePanel(),
        'h-[var(--collapsible-panel-height)] px-2 [font-size:var(--font-size-body)] [font-weight:var(--font-weight-body)] [letter-spacing:var(--tracking-body)] leading-relaxed text-foreground-muted'
    )}
>
    {@render children?.()}
</CollapsiblePanel>
