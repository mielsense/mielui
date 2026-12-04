<script lang="ts">
    import { Button } from '@mielui/svelte/components/button';
    import { DialogTrigger } from '@ui-sdk/svelte/dialog';
    import type { DialogTriggerProps } from '.';

    let {
        class: className,
        children,
        element = $bindable(),
        onclick,
        disabled,
        ...rest
    }: DialogTriggerProps = $props();
</script>

<DialogTrigger {disabled} {onclick}>
    {#snippet render({ props })}
        <Button bind:element {...rest} {...props} class={className}>
            {@render children?.()}
        </Button>
    {/snippet}
</DialogTrigger>
