import type { Manifest } from '@mielui/svelte/_manifest/types';
export const manifest: Manifest = {
    name: 'separator',
    version: '2.0.0',
    visibility: 'public',
    description: 'Semantic or decorative divider in either orientation.',
    files: [
        'components/separator/separator.svelte',
        'components/separator/index.ts',
        'components/separator/manifest.ts'
    ],
    components: ['_internal/utils'],
    shared: ['utils.cn'],
    peerDependencies: {
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
