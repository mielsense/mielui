<script module lang="ts">
    const ERROR_THEME_COLOR = '#dc2626'; // token-lint-disable-line no-literal-color: browser theme-color fallback
    let errorThemeCount = 0;
    let savedThemeColors: Array<{ element: HTMLMetaElement; content: string | null }> | undefined;
    let createdThemeColor: HTMLMetaElement | undefined;

    function applyErrorThemeColor() {
        if (errorThemeCount++ > 0) {
            return;
        }

        const themeColors = Array.from(
            document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
        );
        if (themeColors.length === 0) {
            createdThemeColor = document.createElement('meta');
            createdThemeColor.name = 'theme-color';
            document.head.append(createdThemeColor);
            themeColors.push(createdThemeColor);
        }
        savedThemeColors = themeColors.map((element) => ({
            element,
            content: element.getAttribute('content')
        }));
        for (const { element } of savedThemeColors) {
            element.content = ERROR_THEME_COLOR;
        }
    }

    function restoreThemeColor() {
        if (--errorThemeCount > 0) {
            return;
        }
        for (const { element, content } of savedThemeColors ?? []) {
            if (content === null) {
                element.removeAttribute('content');
            } else {
                element.content = content;
            }
        }
        createdThemeColor?.remove();
        createdThemeColor = undefined;
        savedThemeColors = undefined;
    }
</script>

<script lang="ts">
    import { AlertDialog } from '@ui-sdk/svelte/alert-dialog';
    import { type DialogOpenChangeDetails, Dialog as DialogPrimitive } from '@ui-sdk/svelte/dialog';
    import type { DialogProps, DialogState } from '.';
    import { type DialogContext, findDialogRole, setDialogContext, setDialogRole } from './context';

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
        if (!error || !modalState.open || typeof document === 'undefined') {
            return;
        }
        applyErrorThemeColor();
        return restoreThemeColor;
    });
</script>

<Primitive bind:open={modalState.open} onOpenChange={refuseDismissal}>
    {@render children?.()}
</Primitive>
