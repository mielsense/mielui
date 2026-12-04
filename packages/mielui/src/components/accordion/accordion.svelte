<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { Accordion as AccordionPrimitive } from '@ui-sdk/svelte/accordion';
    import type { AccordionProps } from '.';

    let {
        class: className,
        value = $bindable<string | string[] | undefined>(),
        collapsible = true,
        children,
        ...rest
    }: AccordionProps = $props();

    const type = $derived(rest.type ?? 'single');
    const attributes = $derived.by(() => {
        const { type, onValueChange, ...forwarded } = rest;
        return forwarded;
    });

    const openValues = $derived.by(() => {
        if (Array.isArray(value)) {
            return value;
        }

        return value ? [value] : [];
    });

    function updateValue(next: string[]) {
        if (rest.type === 'multiple') {
            value = next;
            rest.onValueChange?.(next);
            return;
        }
        const selected = next[0];
        value = selected;
        rest.onValueChange?.(selected);
    }
</script>

<AccordionPrimitive
    {...attributes}
    value={openValues}
    multiple={type === 'multiple'}
    {collapsible}
    onValueChange={updateValue}
    data-ui="accordion"
    data-type={type}
    class={cn(className, 'divide-y-[length:var(--border-size)] divide-border')}
>
    {@render children?.()}
</AccordionPrimitive>
