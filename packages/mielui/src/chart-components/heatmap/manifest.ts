import type { Manifest } from '@mielui/svelte/_manifest/types';
export const manifest: Manifest = {
    name: 'heatmap',
    version: '1.1.1',
    visibility: 'public',
    description: 'Daily activity in a keyboard-navigable contribution calendar.',
    files: [
        'attachments/number-shuffle/index.ts',
        'attachments/number-shuffle/render.ts',
        'components/heatmap/heatmap-tooltip.svelte',
        'components/heatmap/heatmap-footer.svelte',
        'components/heatmap/heatmap.svelte',
        'components/heatmap/heatmap-cell.svelte',
        'components/heatmap/heatmap-legend.svelte',
        'components/heatmap/heatmap-summary.svelte',
        'components/heatmap/calendar.ts',
        'components/heatmap/live.ts',
        'components/heatmap/reveal.ts',
        'components/heatmap/heatmap-grid.svelte',
        'components/heatmap/heatmap-header.svelte',
        'components/heatmap/heatmap-month-labels.svelte',
        'components/heatmap/index.ts',
        'components/heatmap/heatmap-calendar.svelte',
        'components/heatmap/context.ts',
        'components/heatmap/controller.svelte.ts',
        'components/heatmap/heatmap-detail.svelte',
        'components/heatmap/heatmap-weekday-labels.svelte',
        'components/heatmap/manifest.ts'
    ],
    components: ['_internal/utils', 'skeleton'],
    shared: [
        'components/_internal/theme-changes',
        'components/_internal/surface',
        'components/_internal/chart-tooltip-surface',
        'utils.cn',
        'transition',
        'utils.createContext'
    ],
    peerDependencies: {
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
