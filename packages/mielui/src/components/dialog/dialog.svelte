<script lang="ts">
    import { AlertDialog } from '@ui-sdk/svelte/alert-dialog';
    import { type DialogOpenChangeDetails, Dialog as DialogPrimitive } from '@ui-sdk/svelte/dialog';
    import type { DialogProps, DialogState } from '.';
    import { type DialogContext, findDialogRole, setDialogContext, setDialogRole } from './context';
    import { holdErrorThemeColor } from './theme-color';

    let {
        open = $bindable(false),
        onOpenChange,
        error = false,
        labels,
        children
    }: DialogProps = $props();

    const role = findDialogRole() ?? 'dialog';
    const Primitive = role === 'alertdialog' ? AlertDialog : DialogPrimitive;
    setDialogRole('dialog');

    const modalState: DialogState = {
        get open() {
            return open;
        },
        set open(value: boolean) {
            if (open === value) {
                return;
            }
            open = value;
            onOpenChange?.(value);
        },
        get error() {
            return error;
        }
    };
    const modalContext = $state<DialogContext>({
        role,
        get labels() {
            return labels;
        },
        motion: undefined,
        state: modalState,
        dismissal: {
            allowClickOutside: true,
            allowEscape: true
        },
        headerSlot: undefined,
        footerSlot: undefined
    });
    setDialogContext(modalContext);

    function refuseDismissal(next: boolean, details: DialogOpenChangeDetails) {
        if (next) {
            return;
        }
        const escapeRefused =
            details.reason === 'escape-key' && !modalContext.dismissal.allowEscape;
        const outsideRefused =
            details.reason === 'outside-press' && !modalContext.dismissal.allowClickOutside;
        if (escapeRefused || outsideRefused) {
            details.cancel();
        }
    }

    $effect(() => {
        if (!error || !modalState.open) {
            return;
        }

        return holdErrorThemeColor();
    });
</script>

<Primitive bind:open={modalState.open} onOpenChange={refuseDismissal}>
    {@render children?.()}
</Primitive>
