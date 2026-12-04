<script lang="ts">
    import { pressable } from '@mielui/svelte/utils';
    import { Toggle } from '@ui-sdk/svelte/toggle';
    import type { ToolbarItemProps } from '.';
    import { readToolbarContext } from './context';
    import { toolbarActionClass } from './styles';

    let {
        element = $bindable(null),
        disabled,
        children,
        class: className,
        ...rest
    }: ToolbarItemProps = $props();
    const toolbar = readToolbarContext();
</script>

<Toggle {...rest} disabled={disabled ?? undefined}>
    {#snippet render({ props, state })}
        <button
            {...props}
            bind:this={element}
            type="button"
            {@attach pressable}
            data-ui="toolbar-item"
            class={toolbarActionClass(className, toolbar.variant, state.pressed)}
        >
            {@render children?.({ pressed: state.pressed })}
        </button>
    {/snippet}
</Toggle>
