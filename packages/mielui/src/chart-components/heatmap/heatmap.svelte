<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import type { HeatmapProps } from '.';
    import { calendar } from './calendar';
    import { setHeatmapContext } from './context';
    import { createHeatmapController } from './controller.svelte';
    import Calendar from './heatmap-calendar.svelte';
    import Detail from './heatmap-detail.svelte';
    import Footer from './heatmap-footer.svelte';
    import Grid from './heatmap-grid.svelte';
    import Header from './heatmap-header.svelte';
    import Legend from './heatmap-legend.svelte';
    import MonthLabels from './heatmap-month-labels.svelte';
    import Summary from './heatmap-summary.svelte';
    import Tooltip from './heatmap-tooltip.svelte';
    import WeekdayLabels from './heatmap-weekday-labels.svelte';

    let {
        days,
        weeks = 26,
        loading = false,
        animation = 'rows',
        endDate,
        weekStartsOn = 0,
        locale = 'en-US',
        onDaySelect,
        labels,
        children,
        class: className,
        ...rest
    }: HeatmapProps = $props();
    const model = $derived(calendar(days, weeks, endDate, weekStartsOn, locale, labels?.unit));
    const empty = $derived(days.length === 0);
    const phase = $derived.by(() => {
        if (loading) {
            return 'loading';
        }

        return empty ? 'empty' : 'ready';
    });
    const heatmap = createHeatmapController({
        get labels() {
            return labels;
        },
        get model() {
            return model;
        },
        get loading() {
            return loading;
        },
        get empty() {
            return empty;
        },
        get animation() {
            return animation;
        },
        get locale() {
            return locale;
        },
        get onDaySelect() {
            return onDaySelect;
        }
    });

    setHeatmapContext(heatmap.context);
</script>

<div
    {...rest}
    {@attach heatmap.observeMotion}
    aria-busy={loading}
    data-state={phase}
    data-ui="heatmap"
    class={cn(className, 'relative flex w-full min-w-0 flex-col gap-4')}
>
    {#if children}
        {@render children({ days: model.cells, total: model.total })}
    {:else}
        <Header><Summary /></Header>
        <Calendar>
            <MonthLabels />
            <WeekdayLabels />
            <Grid />
        </Calendar>
        <Tooltip />
        <Footer>
            <Detail />
            <Legend />
        </Footer>
    {/if}
</div>
