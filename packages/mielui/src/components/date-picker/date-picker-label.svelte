<script lang="ts">
    import { cn, type WithElement } from '@mielui/svelte/utils';
    import type { HTMLLabelAttributes } from 'svelte/elements';
    import { getDatePickerContext } from './context';
    import { dateLabelClasses } from './variants';

    let {
        class: className,
        element = $bindable(null),
        for: htmlFor,
        children,
        ...rest
    }: WithElement<HTMLLabelAttributes, HTMLLabelElement> = $props();
    const context = getDatePickerContext();
</script>

<label
    data-ui="date-picker-label"
    {...rest}
    bind:this={element}
    for={htmlFor ?? context.labelFor}
    data-disabled={context.disabled || undefined}
    class={cn(className, dateLabelClasses)}
>
    {@render children?.()}
</label>
