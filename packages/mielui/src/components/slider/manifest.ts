import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'slider',
    version: '2.0.0',
    visibility: 'public',
    description:
        'Single-value and two-handle range slider with pill handles, a scrub field variant, keyboard controls, and RTL support.',
    role: 'slider',
    files: [
        'components/slider/slider.svelte',
        'components/slider/controller.svelte.ts',
        'components/slider/range.ts',
        'components/slider/index.ts',
        'components/slider/manifest.ts'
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
