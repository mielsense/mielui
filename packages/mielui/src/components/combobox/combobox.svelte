<script lang="ts">
    import {
        Combobox as ComboboxPrimitive,
        createComboboxController as createPrimitiveController
    } from '@ui-sdk/svelte/combobox';
    import type { ComboboxRootProps } from '.';
    import { setComboboxContext, setComboboxLabels } from './context';
    import { createComboboxController } from './controller.svelte';

    let {
        children,
        open = $bindable(false),
        value = $bindable<string | string[] | undefined>(undefined),
        onOpenChange,
        placement = 'bottom',
        inert = true,
        labels,
        ...selection
    }: ComboboxRootProps = $props();

    setComboboxLabels(() => labels);

    const id = $props.id();
    const primitive = createPrimitiveController<string, boolean>();
    const controller = createComboboxController({
        get value() {
            return value;
        },
        set value(next) {
            if (selection.type === 'multiple' && Array.isArray(next)) {
                value = next;
                selection.onValueChange?.(next);
            } else if (selection.type !== 'multiple' && typeof next === 'string') {
                value = next;
                selection.onValueChange?.(next);
            }
        },
        get multiple() {
            return selection.type === 'multiple';
        },
        get open() {
            return open;
        },
        get placement() {
            return placement;
        },
        primitive
    });
    const context = Object.assign(controller, {
        id
    });
    setComboboxContext(context);

    const singleValue = $derived(typeof value === 'string' && value !== '' ? value : null);
    const multipleValue = $derived(Array.isArray(value) ? value : []);
    const modal = $derived.by(() => {
        if (controller.state.appearance === 'input') {
            return false;
        }

        return inert && controller.content.lockScroll ? true : 'pointer';
    });

    $effect(() => {
        const best = controller.bestMatch;
        if (!open || best === undefined) {
            return;
        }
        primitive.highlight(best);
    });

    function changeValue(next: string | string[] | null) {
        if (Array.isArray(next)) {
            controller.commitValues(next);
            return;
        }
        controller.commitValue(next ?? '');
    }

    function changeOpen(
        next: boolean,
        details: {
            reason: string;
            event?: Event;
            cancel: () => void;
        }
    ) {
        if (!next && details.reason === 'outside-press') {
            const target = details.event?.target;
            const insideAnchor = target instanceof Node && controller.anchor?.contains(target);
            if (!controller.content.allowClickOutside || insideAnchor) {
                details.cancel();
                return;
            }
        }
        if (next) {
            controller.prepareOpen(details.reason === 'input-change');
        } else if (details.reason === 'outside-press' || details.reason === 'focus-out') {
            controller.keepFocus();
        }
        open = next;
        onOpenChange?.(next);
    }
</script>

<ComboboxPrimitive
    controller={primitive}
    multiple={selection.type === 'multiple'}
    value={selection.type === 'multiple' ? multipleValue : singleValue}
    onValueChange={changeValue}
    {open}
    onOpenChange={changeOpen}
    onOpenChangeComplete={(next: boolean) => {
        if (!next) {
            controller.finishClose();
        }
    }}
    query={controller.displayQuery}
    onQueryChange={(next: string) => {
        controller.query = next;
    }}
    onHighlight={(next: string | null) => {
        controller.state.activeValue = next ?? undefined;
    }}
    filter={controller.filter}
    itemToLabel={controller.labelOf}
    autoHighlight={controller.query ? false : 'always'}
    disabled={controller.disabled}
    name={controller.name}
    {modal}
    loop
>
    {@render children?.()}
</ComboboxPrimitive>
