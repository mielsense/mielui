import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: '_internal/disclosure',
    version: '1.1.0',
    visibility: 'internal',
    description:
        'Private disclosure lifecycle and content transition wiring shared by Tool and Reasoning, and the trigger row, chevron, and measured-height slide shared by every disclosure.',
    files: [
        'components/_internal/disclosure/index.ts',
        'components/_internal/disclosure/content.svelte.ts',
        'components/_internal/disclosure/lifecycle.svelte.ts',
        'components/_internal/disclosure/slide.ts',
        'components/_internal/disclosure/variants.ts',
        'components/_internal/disclosure/manifest.ts'
    ],
    components: [],
    shared: ['transition'],
    peerDependencies: {
        svelte: '^5.56.0',
        'tailwind-variants': '^3.0.0'
    }
};
