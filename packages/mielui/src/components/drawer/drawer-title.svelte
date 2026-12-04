<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { DrawerTitle } from '@ui-sdk/svelte/drawer';
    import { titleClasses } from '../typography/variants';
    import type { DrawerTitleProps } from '.';

    let {
        element = $bindable(null),
        children,
        class: className,
        ...rest
    }: DrawerTitleProps = $props();
</script>

<DrawerTitle {...rest}>
    {#snippet render({ props })}
        <h2
            {...props}
            bind:this={element}
            data-ui="drawer-title"
            class={cn(className, titleClasses)}
        >
            {@render children?.()}
        </h2>
    {/snippet}
</DrawerTitle>
