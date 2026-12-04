<script lang="ts">
    import { Select as SelectPrimitive } from '@ui-sdk/svelte/select';
    import type { SelectProps } from '.';
    import { type SelectContext, setSelectContext } from './context';

    let {
        children,
        type = 'single',
        value = $bindable(type === 'multiple' ? [] : ''),
        name,
        disabled = false,
        required = false,
        open = $bindable(false),
        onValueChange,
        onOpenChange
    }: SelectProps = $props();
    const singleValue = $derived(typeof value === 'string' ? value : '');
    const multipleValue = $derived(Array.isArray(value) ? value : []);
    const id = $props.id();
    let triggerId = $state(`${id}-trigger`);
    const context: SelectContext = {
        id,
        get triggerId() {
            return triggerId;
        },
        set triggerId(value) {
            triggerId = value;
        }
    };
    setSelectContext(context);

    function updateOpen(next: boolean) {
        if (next) {
            context.onTriggerOpen?.();
        }
        onOpenChange?.(next);
    }

    function updateSingle(next: string | null) {
        const nextValue = next ?? '';
        value = nextValue;
        if (type === 'single') {
            (onValueChange as ((value: string) => void) | undefined)?.(nextValue);
        }
    }

    function updateMultiple(next: string[]) {
        value = next;
        if (type === 'multiple') {
            (onValueChange as ((value: string[]) => void) | undefined)?.(next);
        }
    }
</script>

{#if type === 'multiple'}
    <SelectPrimitive
        multiple
        value={multipleValue}
        bind:open
        onValueChange={updateMultiple}
        onOpenChange={updateOpen}
        {name}
        {disabled}
        {required}
    >
        {@render children?.()}
    </SelectPrimitive>
{:else}
    <SelectPrimitive
        value={singleValue === '' ? null : singleValue}
        bind:open
        onValueChange={updateSingle}
        onOpenChange={updateOpen}
        {name}
        {disabled}
        {required}
    >
        {@render children?.()}
    </SelectPrimitive>
{/if}
