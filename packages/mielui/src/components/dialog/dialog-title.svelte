<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { DialogTitle } from '@ui-sdk/svelte/dialog';
    import { titleClasses } from '../typography/variants';
    import type { DialogTitleProps } from '.';

    let { class: className, children, ...rest }: DialogTitleProps = $props();
</script>

<DialogTitle {...rest} class={cn(className, titleClasses)}>
    {#snippet render({ props })}
        <h1 {...props}>{@render children?.()}</h1>
    {/snippet}
</DialogTitle>
