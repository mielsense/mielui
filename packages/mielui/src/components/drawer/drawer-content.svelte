<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { DrawerContent } from '@ui-sdk/svelte/drawer';
    import { overlaySurface } from '../_internal/surface';
    import type { DrawerContentProps } from '.';
    import { getDrawerContext } from './context';

    let {
        element = $bindable(null),
        children,
        surface,
        class: className,
        ...rest
    }: DrawerContentProps = $props();
    const drawer = getDrawerContext();
</script>

<DrawerContent initialFocus="content">
    {#snippet render({ props })}
        <div
            {...rest}
            {...props}
            bind:this={element}
            data-ui="drawer-content"
            class={cn(
                'group/drawer flex max-w-full outline-none [--drawer-gap:calc(var(--spacing)*2)]',
                'data-[side=bottom]:self-center data-[side=bottom]:mx-[var(--drawer-gap)] data-[side=bottom]:mb-[max(var(--drawer-gap),env(safe-area-inset-bottom))]',
                'data-[side=top]:self-center data-[side=top]:mx-[var(--drawer-gap)] data-[side=top]:mt-[max(var(--drawer-gap),env(safe-area-inset-top))]',
                'data-[side=left]:my-[var(--drawer-gap)] data-[side=left]:ml-[max(var(--drawer-gap),env(safe-area-inset-left))]',
                'data-[side=right]:my-[var(--drawer-gap)] data-[side=right]:mr-[max(var(--drawer-gap),env(safe-area-inset-right))]'
            )}
        >
            <div
                data-ui="drawer-panel"
                data-surface={surface}
                class={cn(
                    className,
                    overlaySurface(surface),
                    'mielui-modal-frame flex min-h-0 flex-col overflow-hidden text-foreground shadow-[var(--elevation-modal)]',
                    'group-data-[side=bottom]/drawer:max-h-[calc(100dvh-var(--drawer-gap)*2-var(--spacing)*8)] group-data-[side=bottom]/drawer:w-xl group-data-[side=bottom]/drawer:max-w-[calc(100vw-var(--drawer-gap)*2)]',
                    'group-data-[side=top]/drawer:max-h-[calc(100dvh-var(--drawer-gap)*2-var(--spacing)*8)] group-data-[side=top]/drawer:w-xl group-data-[side=top]/drawer:max-w-[calc(100vw-var(--drawer-gap)*2)]',
                    'group-data-[side=left]/drawer:w-96 group-data-[side=left]/drawer:max-w-[calc(100vw-var(--drawer-gap)*2-var(--spacing)*8)]',
                    'group-data-[side=right]/drawer:w-96 group-data-[side=right]/drawer:max-w-[calc(100vw-var(--drawer-gap)*2-var(--spacing)*8)]'
                )}
            >
                <div
                    data-ui="drawer-surface"
                    class="mielui-inset-surface relative flex min-h-0 flex-1 flex-col overflow-hidden"
                >
                    {@render children?.()}
                </div>
                {@render drawer.footer?.()}
            </div>
        </div>
    {/snippet}
</DrawerContent>
