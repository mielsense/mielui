<script lang="ts">
    import { pressable } from '@mielui/svelte/utils';
    import { ToolbarButton } from '@ui-sdk/svelte/toolbar';
    import type { ToolbarButtonProps } from '.';
    import { defaultToolbarContext, findToolbarContext } from './context';
    import { toolbarActionClass } from './styles';

    let {
        element = $bindable(null),
        disabled,
        children,
        render: renderTrigger,
        class: className,
        ...rest
    }: ToolbarButtonProps = $props();
    const found = findToolbarContext();
    const inToolbar = found !== undefined;
    const toolbar = found ?? defaultToolbarContext;
    const on = $derived(rest['aria-pressed'] === true || rest['aria-pressed'] === 'true');
    const controlClass = $derived(toolbarActionClass(className, toolbar.variant, on));
    const plainProps = $derived({
        ...rest,
        disabled: disabled ?? undefined
    });
</script>

{#snippet control(props: Record<string, unknown>)}
    {#if renderTrigger}
        {@render renderTrigger({ props })}
    {:else}
        <button
            {...props}
            bind:this={element}
            type="button"
            {@attach pressable}
            data-ui="toolbar-button"
            class={controlClass}
        >
            {@render children?.()}
        </button>
    {/if}
{/snippet}

{#if inToolbar}
    <ToolbarButton {...plainProps} focusableWhenDisabled={false}>
        {#snippet render({ props })}
            {@render control(props)}
        {/snippet}
    </ToolbarButton>
{:else}
    {@render control(plainProps)}
{/if}
