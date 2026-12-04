import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'card',
    version: '1.2.0',
    visibility: 'public',
    description: 'Surface container with Header, Title, Description, Content, and Footer subparts.',
    files: [
        'components/card/card.svelte',
        'components/card/card-header.svelte',
        'components/card/card-title.svelte',
        'components/card/card-description.svelte',
        'components/card/card-content.svelte',
        'components/card/card-footer.svelte',
        'components/card/context.ts',
        'components/card/index.ts',
        'components/card/manifest.ts'
    ],
    components: ['_internal/utils', 'typography'],
    shared: ['utils.cn', 'utils.createContext'],
    peerDependencies: {
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
