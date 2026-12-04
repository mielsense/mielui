<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { DrawerDescription } from '@ui-sdk/svelte/drawer';
    import { descriptionClasses } from '../typography/variants';
    import type { DrawerDescriptionProps } from '.';

    let {
        element = $bindable(null),
        children,
        class: className,
        ...rest
    }: DrawerDescriptionProps = $props();
</script>

<DrawerDescription {...rest}>
    {#snippet render({ props })}
        <p
            {...props}
            bind:this={element}
            data-ui="drawer-description"
            class={cn(className, descriptionClasses)}
        >
            {@render children?.()}
        </p>
    {/snippet}
</DrawerDescription>
