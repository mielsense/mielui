import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'switch',
    version: '2.0.0',
    visibility: 'public',
    description:
        'Toggle switch with role="switch", bindable checked state, optional label and description.',
    role: 'switch',
    files: [
        'components/switch/switch.svelte',
        'components/switch/index.ts',
        'components/switch/manifest.ts'
    ],
    components: ['_internal/utils'],
    shared: ['components/_internal/field-metadata', 'utils.cn'],
    peerDependencies: {
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
