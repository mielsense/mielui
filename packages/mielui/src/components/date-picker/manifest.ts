import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'date-picker',
    version: '3.0.0',
    visibility: 'public',
    description:
        'Typed date field and top-layer calendar popup on ui-sdk with ISO date values, locale parsing, validation, and form support.',
    files: [
        'components/date-picker/context.ts',
        'components/date-picker/controller.svelte.ts',
        'components/date-picker/date-input.svelte',
        'components/date-picker/date-picker-calendar.svelte',
        'components/date-picker/date-picker-content.svelte',
        'components/date-picker/date-picker-input.svelte',
        'components/date-picker/date-picker-label.svelte',
        'components/date-picker/date-picker-trigger.svelte',
        'components/date-picker/date-picker.svelte',
        'components/date-picker/validity.ts',
        'components/date-picker/variants.ts',
        'components/date-picker/index.ts',
        'components/date-picker/manifest.ts'
    ],
    components: ['_internal/utils', 'calendar', 'button', 'input'],
    shared: ['utils.cn', 'utils.createContext', 'hugeicons-icon', 'components/_internal/surface'],
    peerDependencies: {
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        '@hugeicons/core-free-icons': '^4.3.0',
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
