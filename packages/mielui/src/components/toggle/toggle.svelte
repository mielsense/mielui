<script lang="ts">
    import { cn, pressable } from '@mielui/svelte/utils';
    import { Toggle as TogglePrimitive } from '@ui-sdk/svelte/toggle';
    import type { ToggleProps } from '.';
    import { toggle } from './variants';

    let {
        class: className,
        pressed = $bindable(false),
        disabled = false,
        size = 'md',
        variant = 'default',
        children,
        onPressedChange,
        value,
        ...rest
    }: ToggleProps = $props();
</script>

<TogglePrimitive
    {...rest}
    bind:pressed
    {disabled}
    onPressedChange={(next) => {
        onPressedChange?.(next);
    }}
>
    {#snippet render({ props, state })}
        <button
            {...props}
            type="button"
            {value}
            {@attach pressable}
            data-ui="toggle"
            class={cn(className, toggle({ variant, pressed: state.pressed, size }))}
        >
            {@render children?.()}
        </button>
    {/snippet}
</TogglePrimitive>
