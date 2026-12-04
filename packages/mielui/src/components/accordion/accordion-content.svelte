<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { AccordionPanel } from '@ui-sdk/svelte/accordion';
    import { disclosurePanel } from '../_internal/disclosure/variants';
    import type { AccordionContentProps } from '.';

    let { class: className, children, ...rest }: AccordionContentProps = $props();
</script>

<AccordionPanel
    {...rest}
    data-ui="accordion-content"
    class={cn(
        className,
        disclosurePanel(),
        'h-[var(--accordion-panel-height)] [font-size:var(--font-size-body)] [font-weight:var(--font-weight-body)] [letter-spacing:var(--tracking-body)] leading-relaxed text-pretty text-foreground-muted'
    )}
>
    <div class="px-2 pt-0.5 pb-3">
        {@render children?.()}
    </div>
</AccordionPanel>
