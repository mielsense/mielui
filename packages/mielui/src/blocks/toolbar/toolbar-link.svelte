<script lang="ts">
    import { pressable } from '@mielui/svelte/utils';
    import { ToolbarLink } from '@ui-sdk/svelte/toolbar';
    import type { ToolbarLinkProps } from '.';
    import { readToolbarContext } from './context';
    import { toolbarActionClass } from './styles';

    let {
        element = $bindable(null),
        children,
        class: className,
        ...rest
    }: ToolbarLinkProps = $props();
    const toolbar = readToolbarContext();
    const on = $derived(Boolean(rest['aria-current']) && rest['aria-current'] !== 'false');
    const controlClass = $derived(toolbarActionClass(className, toolbar.variant, on));
</script>

<ToolbarLink {...rest}>
    {#snippet render({ props })}
        <a
            {...props}
            bind:this={element}
            {@attach pressable}
            data-ui="toolbar-link"
            class={controlClass}
        >
            {@render children?.()}
        </a>
    {/snippet}
</ToolbarLink>
