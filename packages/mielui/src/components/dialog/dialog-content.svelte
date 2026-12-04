<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { DialogBackdrop, DialogContent } from '@ui-sdk/svelte/dialog';
    import OverlayClose from '../_internal/overlay-close.svelte';
    import { overlaySurface } from '../_internal/surface';
    import type { DialogContentProps } from '.';
    import { type DialogFooterSlot, getDialogContext } from './context';

    let {
        class: className,
        surface,
        allowClickOutside = true,
        allowEscape = true,
        overlayClass = '',
        surfaceClass = '',
        showClose = true,
        size = 'lg',
        children,
        ...rest
    }: DialogContentProps = $props();

    const dialog = getDialogContext();
    dialog.dismissal = {
        get allowClickOutside() {
            return allowClickOutside;
        },
        get allowEscape() {
            return allowEscape;
        }
    };

    const sizeClasses = {
        xs: 'max-w-xs',
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-xl',
        xl: 'max-w-2xl'
    };
    const sizeClass = $derived(sizeClasses[size]);
    const animated = $derived(dialog.motion !== 'none');
    const isDestructiveAlert = $derived(dialog.role === 'alertdialog' && dialog.state.error);
</script>

{#snippet strip(slot: DialogFooterSlot, part: string, classes: string)}
    <div {...slot.rest} data-ui={part} class={cn(slot.className, classes)}>
        {@render slot.children?.()}
    </div>
{/snippet}

<DialogBackdrop
    data-ui="dialog-overlay"
    class={cn(overlayClass, 'mielui-overlay-scrim fixed inset-0', animated && 'mielui-motion-scrim')}
/>
<DialogContent
    initialFocus={dialog.role === 'alertdialog' ? '[data-dialog-cancel]' : undefined}
    data-motion={animated ? 'dialog' : 'none'}
    class={cn(
        className,
        overlaySurface(surface),
        'mielui-popup mielui-modal-frame origin-center text-foreground shadow-[var(--elevation-modal)]',
        // token-lint-disable-next-line no-literal-length
        'fixed inset-x-0 top-0 bottom-[var(--keyboard-inset,0px)] m-auto flex h-fit min-h-20 w-[calc(100%-var(--overlay-gutter))] flex-col overflow-hidden md:bottom-[calc(var(--keyboard-inset,0px)+6rem)] md:w-full max-h-[calc(var(--visual-viewport-height,100dvh)-var(--overlay-gutter))]',
        animated && 'mielui-motion-modal',
        sizeClass
    )}
    data-ui="dialog-panel"
    data-surface={surface}
    data-destructive={isDestructiveAlert || undefined}
    {...rest}
    data-dialog-panel
>
    {#if dialog.headerSlot}
        {@render strip(dialog.headerSlot, 'dialog-frame-header', 'flex w-full flex-row items-center gap-2')}
    {/if}
    <div
        class={cn(
            surfaceClass,
            'relative flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain p-5',
            showClose && '[&_[data-ui=dialog-header]]:pr-8'
        )}
        data-ui="dialog-surface"
    >
        {#if showClose}
            <OverlayClose
                aria-label={dialog.labels?.close}
                onclick={() => {
                    dialog.state.open = false;
                }}
            />
        {/if}
        {@render children?.()}
    </div>
    {#if dialog.footerSlot}
        {@render strip(dialog.footerSlot, 'dialog-footer', 'flex w-full flex-row items-center gap-2 p-2')}
    {/if}
</DialogContent>
