import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'gauge',
    version: '1.1.1',
    visibility: 'public',
    description:
        'Circular meter for bounded quantities such as context remaining, usage limits, storage, and seats.',
    role: 'meter',
    files: [
        'components/gauge/gauge.svelte',
        'components/gauge/arc-path.ts',
        'components/gauge/live-motion.ts',
        'components/gauge/index.ts',
        'components/gauge/manifest.ts',
        'attachments/number-shuffle/index.ts',
        'attachments/number-shuffle/render.ts'
    ],
    components: ['_internal/utils', 'skeleton'],
    shared: ['components/_internal/theme-changes', 'transition', 'utils.cn'],
    peerDependencies: {
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
