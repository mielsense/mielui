<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { Accordion as AccordionPrimitive } from '@ui-sdk/svelte/accordion';
    import type { AccordionProps } from '.';

    let {
        class: className,
        value = $bindable<string | string[] | undefined>(),
        collapsible = true,
        children,
        ...mode
    }: AccordionProps = $props();

    const type = $derived(mode.type ?? 'single');
    const attributes = $derived.by(() => {
        const { type, onValueChange, ...rest } = mode;
        return rest;
    });

    const openValues = $derived.by(() => {
        if (Array.isArray(value)) {
            return value;
        }

        return value ? [value] : [];
    });

    function updateValue(next: string[]) {
        if (mode.type === 'multiple') {
            value = next;
            mode.onValueChange?.(next);
            return;
        }
        const selected = next[0];
        value = selected;
        mode.onValueChange?.(selected);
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
