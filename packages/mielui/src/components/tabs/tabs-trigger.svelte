<script lang="ts">
    import { cn, pressable } from '@mielui/svelte/utils';
    import { TabsTab } from '@ui-sdk/svelte/tabs';
    import type { TabsTriggerProps } from '.';
    import { getTabsContext } from './context';
    import { tabTriggerId } from './id';

    let {
        children,
        class: className,
        value,
        disabled = false,
        ...rest
    }: TabsTriggerProps = $props();

    const tabsState = getTabsContext();

    const active = $derived(tabsState.value === value);

    const segmented = $derived(tabsState.variant === 'segmented');
    const vertical = $derived(tabsState.orientation === 'vertical');
    const fallbackClasses = {
        ghost: '[[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:bg-[var(--color-wash)]',
        segmented:
            '[[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:bg-[var(--color-card)] [[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:shadow-[0_0_0_var(--border-size)_var(--color-border)] dark:[[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:bg-[color-mix(in_srgb,var(--color-foreground)_16%,var(--color-card))]',
        horizontal:
            '[[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:after:absolute [[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:after:inset-x-0 [[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:after:-bottom-1 [[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:after:h-[var(--size-hairline)] [[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:after:rounded-full [[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:after:bg-foreground',
        vertical:
            '[[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:after:absolute [[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:after:inset-y-0 [[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:after:-end-1 [[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:after:w-[var(--size-hairline)] [[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:after:rounded-full [[data-ui=tabs-list]:not(:has(>[data-ui=tabs-indicator][data-visible]))_&]:after:bg-foreground'
    };
    const fallbackClass = $derived.by(() => {
        if (!active) {
            return undefined;
        }
        if (tabsState.variant === 'default') {
            return vertical ? fallbackClasses.vertical : fallbackClasses.horizontal;
        }

        return fallbackClasses[tabsState.variant];
    });
    const radiusClass = $derived(
        segmented
            ? 'rounded-[min(calc(var(--radius-control)-var(--spacing)),calc(var(--size-control-sm)/2))]'
            : 'rounded-[var(--radius-control)]'
    );
</script>

<TabsTab {...rest} {value} {disabled}>
    {#snippet render({ props })}
        <button
            {...props}
            type="button"
            id={tabTriggerId(tabsState.id, value)}
            use:pressable
            data-ui="tabs-trigger"
            data-value={value}
            class={cn(
                className,
                radiusClass,
                fallbackClass,
                vertical && 'w-full justify-start text-start',
                'mielui-press relative z-10 inline-flex h-[var(--size-control-sm)] items-center justify-center select-none hover:cursor-[var(--ui-cursor-interactive)] px-3 text-sm [font-weight:var(--font-weight-button)] [letter-spacing:var(--tracking-button)] leading-tight transition-[color,box-shadow,transform,scale] [transition-duration:var(--motion-duration-press)] ease-[var(--ease-press)] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-0 focus-visible:shadow-[var(--focus-ring)] data-disabled:cursor-not-allowed data-disabled:opacity-[var(--opacity-disabled)]',
                active ? 'text-foreground' : 'text-foreground-muted hover:text-foreground'
            )}
        >
            {@render children?.()}
        </button>
    {/snippet}
</TabsTab>
