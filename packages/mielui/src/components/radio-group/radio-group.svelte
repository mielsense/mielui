<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { RadioGroup as RadioGroupPrimitive } from '@ui-sdk/svelte/radio';
    import { untrack } from 'svelte';
    import type { RadioGroupProps } from '.';
    import { setRadioGroupContext } from './context';

    let {
        class: className,
        value = $bindable<string | undefined>(),
        name,
        disabled = false,
        onValueChange,
        children,
        ...rest
    }: RadioGroupProps = $props();

    const initialValue = untrack(() => value);

    setRadioGroupContext({
        get disabled() {
            return disabled;
        }
    });

    function updateValue(next: string | null) {
        value = next ?? undefined;

        if (next !== null) {
            onValueChange?.(next);
        }
    }
</script>

<RadioGroupPrimitive
    {...rest}
    value={value ?? null}
    defaultValue={initialValue ?? null}
    {name}
    {disabled}
    onValueChange={updateValue}
>
    {#snippet render({ props })}
        <div {...props} data-ui="radio-group" class={cn(className, 'grid gap-3')}>
            {@render children?.()}
        </div>
    {/snippet}
</RadioGroupPrimitive>
