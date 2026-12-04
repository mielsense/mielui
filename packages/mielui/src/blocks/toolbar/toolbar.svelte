<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { Toolbar as Primitive } from '@ui-sdk/svelte/toolbar';
    import type { ToolbarProps } from '.';
    import { defaultToolbarContext, setToolbarContext } from './context';

    let { children, class: className, ...rest }: ToolbarProps = $props();

    setToolbarContext(defaultToolbarContext);
</script>

<Primitive {...rest}>
    {#snippet render({ props })}
        <div
            {...props}
            data-ui="toolbar"
            class={cn(
                className,
                'flex flex-wrap items-center justify-between gap-1 p-1.5 text-foreground'
            )}
        >
            {@render children?.()}
        </div>
    {/snippet}
</Primitive>
