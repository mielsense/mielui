<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { Separator as Primitive } from '@ui-sdk/svelte/separator';
    import type { SeparatorProps } from '.';

    let {
        element = $bindable(null),
        orientation = 'horizontal',
        decorative = false,
        class: className,
        ...rest
    }: SeparatorProps = $props();
</script>

<Primitive {orientation} {decorative}>
    {#snippet render({ props })}
        <div
            {...props}
            {...rest}
            bind:this={element}
            data-ui="separator"
            class={cn(
                className,
                'shrink-0 bg-border',
                orientation === 'horizontal'
                    ? 'h-[var(--border-size)] w-full'
                    : 'h-full min-h-4 w-[var(--border-size)]'
            )}
        ></div>
    {/snippet}
</Primitive>
