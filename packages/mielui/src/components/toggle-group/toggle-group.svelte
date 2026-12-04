<script lang="ts">
    import { cn, travelingHighlight } from '@mielui/svelte/utils';
    import { ToggleGroup as ToggleGroupPrimitive } from '@ui-sdk/svelte/toggle';
    import type { ToggleGroupProps } from '.';
    import { setToggleGroupContext } from './context';

    let {
        class: className,
        value = $bindable<string | string[] | undefined>(),
        disabled = false,
        size = 'sm',
        children,
        ...rest
    }: ToggleGroupProps = $props();

    const type = $derived(rest.type ?? 'single');
    const attributes = $derived.by(() => {
        const { type, onValueChange, ...forwarded } = rest;
        return forwarded;
    });

    const pressedValues = $derived.by(() => {
        if (Array.isArray(value)) {
            return value;
        }

        return value ? [value] : [];
    });

    function updateValue(next: string[]) {
        if (rest.type === 'multiple') {
            value = next;
            rest.onValueChange?.(next);
            return;
        }
        const selected = next[0];
        value = selected;
        rest.onValueChange?.(selected);
    }

    setToggleGroupContext({
        get type() {
            return type;
        },
        get size() {
            return size;
        }
    });

    const selection = {
        itemSelector: '[data-collection-item][data-collection-active="true"]'
    };
    const track =
        'relative inline-flex items-center gap-1 rounded-[min(var(--radius-control),calc(var(--mielui-toggle-group-item)/2+var(--spacing)))] bg-secondary p-1 data-[size=sm]:[--mielui-toggle-group-item:var(--size-control-sm)] data-[size=md]:[--mielui-toggle-group-item:var(--size-control-md)] data-[size=lg]:[--mielui-toggle-group-item:var(--size-control-lg)]';

    /**
     * Dresses the shared traveling highlight as the neutral fill. Must run
     * after `travelingHighlight`, which creates the element.
     */
    function litPill(node: HTMLElement) {
        const pill = node.querySelector(':scope > .mielui-item-highlight');

        pill?.classList.add(
            'mielui-glow',
            'mielui-glow-neutral',
            'absolute',
            'rounded-[min(calc(var(--radius-control)-var(--spacing)),calc(var(--mielui-toggle-group-item)/2))]',
            'shadow-[var(--mielui-glow-shadow)]'
        );
    }
</script>

<ToggleGroupPrimitive
    {...attributes}
    value={pressedValues}
    multiple={type === 'multiple'}
    {disabled}
    onValueChange={updateValue}
>
    {#snippet render({ props })}
        <div
            {...props}
            data-ui="toggle-group"
            data-size={size}
            {@attach travelingHighlight(selection)}
            {@attach litPill}
            class={cn(className, track)}
        >
            {@render children?.()}
        </div>
    {/snippet}
</ToggleGroupPrimitive>
