<script lang="ts">
    import { Button } from '@mielui/svelte/components/button';
    import type { SheetCloseProps } from '.';
    import { getSheetContext } from './context';

    let {
        class: className,
        children,
        element = $bindable(),
        onclick,
        ...rest
    }: SheetCloseProps = $props();

    const sheet = getSheetContext();
</script>

<Button
    bind:element
    data-ui="sheet-close"
    variant="ghost"
    onclick={(event) => {
        onclick?.(event);
        if (!event.defaultPrevented) {
            sheet.state.open = false;
        }
    }}
    class={className}
    {...rest}
>
    {@render children?.()}
</Button>
