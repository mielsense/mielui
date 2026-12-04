<script lang="ts">
    import { Dialog as DialogPrimitive } from '@ui-sdk/svelte/dialog';
    import type { SheetProps, SheetState } from '.';
    import { type SheetContext, setSheetContext } from './context';

    let { open = $bindable(false), onOpenChange, labels, children }: SheetProps = $props();

    const sheetState: SheetState = {
        get open() {
            return open;
        },
        set open(value: boolean) {
            if (open === value) {
                return;
            }
            open = value;
            onOpenChange?.(value);
        }
    };
    const context = $state<SheetContext>({
        get labels() {
            return labels;
        },
        state: sheetState,
        dismissal: {
            allowClickOutside: true
        },
        footer: undefined
    });
    setSheetContext(context);
</script>

<DialogPrimitive
    bind:open={sheetState.open}
    closeOnOutsidePress={context.dismissal.allowClickOutside}
>
    {@render children?.()}
</DialogPrimitive>
