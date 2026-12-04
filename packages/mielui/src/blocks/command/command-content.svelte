<script lang="ts">
    import * as Dialog from '@mielui/svelte/components/dialog';
    import { cn } from '@mielui/svelte/utils';
    import { Command } from '@ui-sdk/svelte/command';
    import type { Snippet } from 'svelte';
    import { getDialogContext } from '../../components/dialog/context';
    import { findCommandLabels, getCommandContext } from './context';

    const dialog = getDialogContext();
    dialog.motion = 'none';
    const labels = findCommandLabels();
    const controller = getCommandContext();
    const { state: command } = controller;

    type Props = {
        surface?: 'solid' | 'glass';
        children?: Snippet;
        class?: string;
        allowClickOutside?: boolean;
    };

    let { children, class: className, allowClickOutside = true, ...rest }: Props = $props();
</script>

<Dialog.Content
    {allowClickOutside}
    size="xl"
    showClose={false}
    data-ui="command-content"
    aria-label={labels?.()?.palette ?? 'Command palette'}
    class={cn(
        className,
        // token-lint-disable-next-line no-literal-length: command palette overlay bounds
        'flex max-h-[min(28rem,calc(var(--visual-viewport-height,100dvh)-var(--overlay-gutter)))] min-h-20 w-[calc(100%-var(--overlay-gutter))] max-w-[32.5rem] flex-col overflow-hidden [--mielui-plate-radius:calc(var(--radius-2xl)*1.5*var(--mielui-squircle,1))]'
    )}
    surfaceClass="min-h-0 flex-1 gap-0 overflow-hidden p-0"
    {...rest}
>
    <Command
        bind:query={command.searchContent}
        bind:value={
            () => command.activeId ?? null,
            (next) => {
                command.activeId = next ?? undefined;
            }
        }
        filter={controller.filter}
        autoHighlight={false}
        loop
        announcement={() => null}
        class="flex min-h-0 flex-1 flex-col"
    >
        {@render children?.()}
    </Command>
</Dialog.Content>
