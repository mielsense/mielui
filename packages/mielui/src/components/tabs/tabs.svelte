<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { Tabs as TabsPrimitive } from '@ui-sdk/svelte/tabs';
    import type { TabsProps } from '.';
    import { setTabsContext } from './context';

    let {
        children,
        class: className,
        value = $bindable(''),
        onValueChange,
        orientation = 'horizontal',
        activationMode = 'automatic',
        variant = 'default',
        ...rest
    }: TabsProps = $props();

    const id = $props.id();

    function updateValue(next: string) {
        value = next;
        onValueChange?.(next);
    }

    setTabsContext({
        id,
        get value() {
            return value;
        },
        get orientation() {
            return orientation;
        },
        get variant() {
            return variant;
        },
        select: updateValue
    });
</script>

<TabsPrimitive
    {...rest}
    {value}
    {orientation}
    activation={activationMode}
    loop
    onValueChange={(next) => {
        if (next !== null) {
            updateValue(next);
        }
    }}
    class={cn(className, orientation === 'vertical' && 'flex items-start gap-4')}
    data-ui="tabs"
    data-variant={variant}
>
    {@render children?.()}
</TabsPrimitive>
