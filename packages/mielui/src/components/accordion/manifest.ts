import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'accordion',
    version: '2.0.0',
    visibility: 'public',
    description: 'Vertically stacked disclosure panels. Single or multiple expanded items.',
    files: [
        'components/accordion/accordion.svelte',
        'components/accordion/accordion-item.svelte',
        'components/accordion/accordion-trigger.svelte',
        'components/accordion/accordion-content.svelte',
        'components/accordion/index.ts',
        'components/accordion/manifest.ts'
    ],
    components: ['_internal/utils', '_internal/disclosure'],
    shared: ['hugeicons-icon', 'utils.cn'],
    peerDependencies: {
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        '@hugeicons/core-free-icons': '^4.3.0',
        cnfast: '^0.0.8',
        'tailwind-merge': '^3.0.0',
        'tailwind-variants': '^3.0.0',
        svelte: '^5.56.0'
    }
};
