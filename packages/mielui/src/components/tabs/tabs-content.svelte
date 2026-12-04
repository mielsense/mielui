<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { TabsPanel } from '@ui-sdk/svelte/tabs';
    import type { TabsContentProps } from '.';
    import { getTabsContext } from './context';
    import { tabTriggerId } from './id';

    let {
        children,
        class: className,
        value,
        forceMount = false,
        ...rest
    }: TabsContentProps = $props();

    const tabsState = getTabsContext();
</script>

<TabsPanel {...rest} {value} keepMounted={forceMount}>
    {#snippet render({ props })}
        <div
            {...props}
            aria-labelledby={tabTriggerId(tabsState.id, value)}
            data-ui="tabs-content"
            class={cn(
                className,
                tabsState.orientation === 'vertical' && 'min-w-0 flex-1',
                'rounded-[var(--radius-md)] focus-visible:outline-none focus-visible:shadow-[var(--focus-ring)]'
            )}
        >
            {@render children?.()}
        </div>
    {/snippet}
</TabsPanel>
