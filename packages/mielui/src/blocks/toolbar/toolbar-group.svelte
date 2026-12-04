<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { ToggleGroup } from '@ui-sdk/svelte/toggle';
    import type { ToolbarGroupProps } from '.';
    import { readToolbarContext } from './context';

    let {
        element = $bindable(null),
        value = $bindable<string | string[]>(),
        children,
        class: className,
        ...mode
    }: ToolbarGroupProps = $props();
    const toolbar = readToolbarContext();
    const groupClass = $derived(
        cn(
            className,
            toolbar.orientation === 'vertical' && 'flex-col items-stretch',
            'flex items-center gap-1'
        )
    );
    const attributes = $derived.by(() => {
        const { type, onValueChange, ...rest } = mode;

        return rest;
    });
    const pressedValues = $derived.by(() => {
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

        const selected = next[0] ?? '';

        value = selected;
        mode.onValueChange?.(selected);
    }
</script>

<ToggleGroup
    {...attributes}
    value={pressedValues}
    multiple={mode.type === 'multiple'}
    orientation={toolbar.orientation}
    onValueChange={updateValue}
>
    {#snippet render({ props })}
        <div {...props} bind:this={element} data-ui="toolbar-group" class={groupClass}>
            {@render children?.()}
        </div>
    {/snippet}
</ToggleGroup>
