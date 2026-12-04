import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'toggle-group',
    version: '2.0.0',
    visibility: 'public',
    description: 'Single or multiple-select toggle group with bindable value (string or string[]).',
    files: [
        'components/toggle-group/toggle-group.svelte',
        'components/toggle-group/toggle-group-item.svelte',
        'components/toggle-group/context.ts',
        'components/toggle-group/index.ts',
        'components/toggle-group/manifest.ts'
    ],
    components: ['_internal/utils'],
    shared: ['utils.cn', 'utils.createContext', 'utils.travelingHighlight'],
    peerDependencies: {
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
