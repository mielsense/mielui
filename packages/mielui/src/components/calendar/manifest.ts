import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'calendar',
    version: '3.0.0',
    visibility: 'public',
    description:
        'Composable single-date calendar on ui-sdk with ISO date values, localized keyboard navigation and month/year controls.',
    files: [
        'components/calendar/calendar-body.svelte',
        'components/calendar/calendar-day.svelte',
        'components/calendar/calendar-grid.svelte',
        'components/calendar/calendar-header.svelte',
        'components/calendar/calendar-heading.svelte',
        'components/calendar/calendar-month-select.svelte',
        'components/calendar/calendar-month.svelte',
        'components/calendar/calendar-next-button.svelte',
        'components/calendar/calendar-prev-button.svelte',
        'components/calendar/calendar-weekday.svelte',
        'components/calendar/calendar-weekdays.svelte',
        'components/calendar/calendar-weeks.svelte',
        'components/calendar/calendar-year-select.svelte',
        'components/calendar/calendar.svelte',
        'components/calendar/context.ts',
        'components/calendar/index.ts',
        'components/calendar/manifest.ts',
        'components/calendar/value.ts',
        'components/calendar/variants.ts'
    ],
    components: ['_internal/utils', 'button'],
    shared: ['utils.cn', 'utils.createContext', 'hugeicons-icon'],
    peerDependencies: {
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        '@hugeicons/core-free-icons': '^4.3.0',
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
