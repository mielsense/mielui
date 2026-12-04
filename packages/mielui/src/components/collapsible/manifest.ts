import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'collapsible',
    version: '2.0.0',
    visibility: 'public',
    description: 'Single-item disclosure panel with bindable open state.',
    files: [
        'components/collapsible/collapsible.svelte',
        'components/collapsible/collapsible-trigger.svelte',
        'components/collapsible/collapsible-content.svelte',
        'components/collapsible/index.ts',
        'components/collapsible/manifest.ts'
    ],
    components: ['_internal/utils', '_internal/disclosure'],
    shared: ['utils.cn'],
    peerDependencies: {
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        cnfast: '^0.0.8',
        'tailwind-merge': '^3.0.0',
        'tailwind-variants': '^3.0.0',
        svelte: '^5.56.0'
    }
};
