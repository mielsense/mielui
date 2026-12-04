<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { TabsIndicator, TabsList } from '@ui-sdk/svelte/tabs';
    import type { TabsListProps } from '.';
    import { getTabsContext } from './context';
    import { createTabIndicators } from './indicators.svelte';

    let { children, class: className, ...rest }: TabsListProps = $props();
    const tabsState = getTabsContext();

    const variant = $derived(tabsState.variant);
    const vertical = $derived(tabsState.orientation === 'vertical');
    let listEl = $state<HTMLDivElement | null>(null);
    let keyboardDriven = $state(false);
    const indicators = createTabIndicators({
        get element() {
            return listEl;
        },
        get state() {
            return tabsState;
        },
        select: tabsState.select
    });

    const settle = $derived(keyboardDriven ? 'none' : undefined);
    const indicatorClass =
        'pointer-events-none absolute invisible data-visible:visible [transition-duration:var(--motion-duration-item)] ease-[var(--ease-out)] data-[activation-direction=none]:transition-none motion-reduce:transition-none';
</script>

<TabsList
    {...rest}
    data-ui="tabs-list"
    data-variant={variant}
    class={cn(
        className,
        'relative inline-flex',
        vertical ? 'flex-col items-stretch' : 'items-center',
        variant === 'segmented' &&
            'rounded-[min(var(--radius-control),calc(var(--size-control-sm)/2+var(--spacing)))] bg-secondary p-1',
        variant === 'ghost' && 'gap-1',
        variant === 'default' && (vertical ? 'gap-1 pe-1' : 'gap-1 pb-1')
    )}
    onkeydowncapture={() => {
        keyboardDriven = true;
    }}
    onpointermovecapture={() => {
        keyboardDriven = false;
    }}
    onpointerdowncapture={() => {
        keyboardDriven = false;
    }}
    onmouseover={indicators.handleMouseOver}
    onfocusin={indicators.handleMouseOver}
    onmouseleave={indicators.handleMouseLeave}
    onfocusout={indicators.handleMouseLeave}
>
    {#snippet render({ props, state, children: content })}
        <div {...props} aria-orientation={tabsState.orientation} bind:this={listEl}>
            {@render content?.(state)}
        </div>
    {/snippet}
    {#if variant === 'default' && indicators.hover}
        <div
            aria-hidden="true"
            class="pointer-events-none absolute top-0 left-0 rounded-[var(--radius-control)] bg-[var(--color-wash)] transition-[translate,width,height,opacity] [transition-duration:var(--motion-duration-item),var(--motion-duration-item),var(--motion-duration-item),var(--motion-duration-hover)] ease-[var(--ease-out)] motion-reduce:transition-none"
            style:translate={`${indicators.hover.left}px ${indicators.hover.top}px`}
            style:width={`${indicators.hover.width}px`}
            style:height={`${indicators.hover.height}px`}
            style:opacity={indicators.hovering ? 1 : 0}
        ></div>
    {/if}
    {#if variant === 'default'}
        <TabsIndicator
            data-ui="tabs-indicator"
            aria-hidden="true"
            class={cn(
                indicatorClass,
                'rounded-full bg-foreground',
                vertical
                    ? 'end-0 top-0 h-(--active-tab-height) w-[var(--size-hairline)] [translate:0_var(--active-tab-top)] transition-[translate,height]'
                    : 'bottom-0 left-0 h-[var(--size-hairline)] w-(--active-tab-width) [translate:var(--active-tab-left)_0] transition-[translate,width]'
            )}
            style={settle ? `transition: ${settle}` : undefined}
        />
    {:else}
        <TabsIndicator
            data-ui="tabs-indicator"
            aria-hidden="true"
            followHover={variant === 'ghost'}
            class={cn(
                indicatorClass,
                'top-0 left-0 h-(--active-tab-height) w-(--active-tab-width) [translate:var(--active-tab-left)_var(--active-tab-top)] transition-[translate,width,height]',
                variant === 'ghost'
                    ? 'rounded-[var(--radius-control)] bg-[var(--color-wash)]'
                    : 'mielui-glow mielui-glow-neutral rounded-[min(calc(var(--radius-control)-var(--spacing)),calc(var(--size-control-sm)/2))] shadow-[var(--mielui-glow-shadow)]'
            )}
            style={settle ? `transition: ${settle}` : undefined}
        />
    {/if}
    {@render children?.()}
</TabsList>
