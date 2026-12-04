import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'progress',
    version: '2.0.0',
    visibility: 'public',
    description: 'Determinate and indeterminate progress bar.',
    role: 'progressbar',
    files: [
        'components/progress/progress.svelte',
        'components/progress/index.ts',
        'components/progress/manifest.ts'
    ],
    components: ['_internal/utils'],
    shared: [
        'components/_internal/theme-changes',
        'components/_internal/motion-loop',
        'utils.cn',
        'transition'
    ],
    peerDependencies: {
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
