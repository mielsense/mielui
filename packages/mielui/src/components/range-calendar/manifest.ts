import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'range-calendar',
    version: '3.0.0',
    visibility: 'public',
    description:
        'Composable date-range calendar on ui-sdk with ISO date values, shared calendar parts and range highlighting.',
    files: [
        'components/range-calendar/index.ts',
        'components/range-calendar/range-calendar-day.svelte',
        'components/range-calendar/range-calendar.svelte',
        'components/range-calendar/manifest.ts'
    ],
    components: ['_internal/utils', 'calendar'],
    shared: ['utils.cn'],
    peerDependencies: {
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        '@hugeicons/core-free-icons': '^4.3.0',
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
