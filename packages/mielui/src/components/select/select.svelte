<script lang="ts">
    import { Select as SelectPrimitive } from '@ui-sdk/svelte/select';
    import type { SelectProps } from '.';
    import { type SelectContext, setSelectContext } from './context';

    let {
        children,
        value = $bindable(),
        name,
        disabled = false,
        required = false,
        open = $bindable(false),
        onOpenChange,
        ...selection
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
        if (selection.type !== 'multiple') {
            selection.onValueChange?.(nextValue);
        }
    }

    function updateMultiple(next: string[]) {
        value = next;
        if (selection.type === 'multiple') {
            selection.onValueChange?.(next);
        }
    }
</script>

{#if selection.type === 'multiple'}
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
