<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { DialogBackdrop, DialogContent } from '@ui-sdk/svelte/dialog';
    import { overlaySurface } from '../_internal/surface';
    import type { SheetContentProps } from '.';
    import { getSheetContext } from './context';

    let {
        class: className,
        surface,
        allowClickOutside = true,
        children,
        side = 'right',
        ...rest
    }: SheetContentProps = $props();

    const sheet = getSheetContext();
    sheet.dismissal = {
        get allowClickOutside() {
            return allowClickOutside;
        }
    };
</script>

<DialogBackdrop
    data-ui="sheet-overlay"
    class="mielui-overlay-scrim mielui-motion-scrim fixed inset-0"
/>
<DialogContent
    data-ui="sheet-content"
    data-surface={surface}
    data-side={side}
    data-motion="sheet"
    data-orientation="vertical"
    class={cn(
        className,
        overlaySurface(surface),
        'mielui-popup mielui-motion-sheet',
        // token-lint-disable-next-line no-literal-length
        'fixed top-[calc(var(--visual-viewport-top,0px)+0.5rem)] bottom-auto flex h-[calc(var(--visual-viewport-height,100dvh)-1rem)] w-[calc(100%-1rem)] max-w-sm flex-col overflow-hidden text-foreground shadow-[var(--elevation-modal)] will-change-transform [backface-visibility:hidden]',
        side === 'left' ? 'left-2' : 'right-2',
        'mielui-modal-frame'
    )}
    {...rest}
>
    <div
        data-ui="sheet-surface"
        class="mielui-inset-surface relative flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain p-5 [&_[data-ui=sheet-header]]:pr-8"
    >
        {@render children?.()}
    </div>
    {@render sheet.footer?.()}
</DialogContent>
