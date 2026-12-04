<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { AccordionItem } from '@ui-sdk/svelte/accordion';
    import type { AccordionItemProps } from '.';

    let {
        class: className,
        value,
        disabled = false,
        children,
        ...rest
    }: AccordionItemProps = $props();
</script>

<AccordionItem
    {...rest}
    {value}
    {disabled}
    data-ui="accordion-item"
    data-value={value}
    class={cn(className, 'group py-1')}
>
    {@render children?.()}
</AccordionItem>
