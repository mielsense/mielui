import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'toggle',
    version: '2.0.0',
    visibility: 'public',
    description:
        'Two-state toggle button with bindable pressed state, sizes (sm/md/lg), variants (default/outline).',
    files: [
        'components/toggle/toggle.svelte',
        'components/toggle/variants.ts',
        'components/toggle/index.ts',
        'components/toggle/manifest.ts'
    ],
    components: ['_internal/utils'],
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
