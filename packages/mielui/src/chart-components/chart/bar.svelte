<script lang="ts">
    import { getChartContext as getLayerChartContext } from 'layerchart';
    import type { ChartBarProps } from '.';
    import { getChartContext } from './context';
    import { reveal, sweep } from './motion';

    let { key, class: className, radius = 4 }: ChartBarProps = $props();
    const chart = getChartContext();
    const layer = getLayerChartContext();
    const token = Symbol('bar');
    const id = $props.id();

    $effect.pre(() => {
        return chart.register(token, key, 'bar');
    });

    const horizontal = $derived(chart.orientation === 'horizontal');
    const index = $derived(Math.max(0, chart.barKeys.indexOf(key)));
    const size = $derived.by(() => {
        const extent = horizontal ? layer.height : layer.width;
        const positions = chart.data
            .map((_, row) =>
                Number((horizontal ? layer.yScale : layer.xScale)(chart.position(row)))
            )
            .sort((a, b) => a - b);
        const gaps = positions
            .slice(1)
            .map((value, i) => value - positions[i])
            .filter((value) => value > 0);
        return gaps.length ? Math.min(...gaps) : extent;
    });
    const count = $derived(chart.stacked ? 1 : Math.max(1, chart.barKeys.length));
    const width = $derived((size * 0.72) / count);
    function geometry(row: number, value: number) {
        const start = chart.stacked
            ? chart.barKeys.slice(0, index).reduce((sum, name) => {
                  const prior = chart.value(row, name) ?? 0;
                  return sum + (Math.sign(prior) === Math.sign(value) ? prior : 0);
              }, 0)
            : 0;
        const scale = horizontal ? layer.xScale : layer.yScale;
        const a = Number(scale(start));
        const b = Number(scale(start + value));
        const center = Number((horizontal ? layer.yScale : layer.xScale)(chart.position(row)));
        const category = center - size * 0.36 + (chart.stacked ? 0 : index * width);
        return {
            x: horizontal ? Math.min(a, b) : category,
            y: horizontal ? category : Math.min(a, b),
            width: horizontal ? Math.abs(b - a) : Math.max(1, width - 2),
            height: horizontal ? Math.max(1, width - 2) : Math.abs(b - a)
        };
    }

    function cornerRadius(box: ReturnType<typeof geometry>) {
        return chart.stacked ? 0 : Math.min(radius, box.width / 2, box.height / 2);
    }

    function origin(box: ReturnType<typeof geometry>) {
        return horizontal ? `${layer.xScale(0)}px ${box.y}px` : `${box.x}px ${layer.yScale(0)}px`;
    }

    function sweepPhase(row: number) {
        return row / Math.max(1, chart.data.length - 1);
    }
</script>

<g data-ui="chart-bar" class={className} fill={chart.color(key)}>
    {#each chart.data as row, i (String(row[chart.x]) + i)}
        {const value = $derived(chart.value(i, key))}
        {#if value !== null}
            {const box = $derived(geometry(i, value))}
            <rect
                {...box}
                rx={cornerRadius(box)}
                opacity={chart.active === null || chart.active === i ? 1 : 0.45}
                style:transform-origin={origin(box)}
                {@attach (element: SVGElement) => reveal(element, chart, 'bar')}
            />
            {#if chart.animation === 'live' && chart.motion}
                <defs>
                    <clipPath id={`${id}-${i}`}>
                        <rect {...box} rx={cornerRadius(box)} />
                    </clipPath>
                    <linearGradient
                        id={`${id}-light-${i}`}
                        x1="0"
                        y1="0"
                        x2={horizontal ? '1' : '0'}
                        y2={horizontal ? '0' : '1'}
                    >
                        <stop offset="30%" stop-color="white" stop-opacity="0" />
                        <stop offset="50%" stop-color="white" stop-opacity="0.14" />
                        <stop offset="70%" stop-color="white" stop-opacity="0" />
                    </linearGradient>
                </defs>
                <g clip-path={`url(#${id}-${i})`} class="pointer-events-none">
                    <rect
                        {...box}
                        fill={`url(#${id}-light-${i})`}
                        opacity="0"
                        class="[transform-box:fill-box]"
                        {@attach (element: SVGElement) => sweep(element, chart, sweepPhase(i))}
                    />
                </g>
            {/if}
        {/if}
    {/each}
</g>
