import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'tabs',
    version: '2.0.0',
    visibility: 'public',
    description:
        'Horizontal or vertical tabbed interface with List, Trigger, and Content subparts. Supports three visual variants and a bindable active value.',
    role: 'tablist',
    files: [
        'components/tabs/tabs.svelte',
        'components/tabs/tabs-list.svelte',
        'components/tabs/tabs-trigger.svelte',
        'components/tabs/tabs-content.svelte',
        'components/tabs/id.ts',
        'components/tabs/context.ts',
        'components/tabs/indicators.svelte.ts',
        'components/tabs/index.ts',
        'components/tabs/manifest.ts'
    ],
    components: ['_internal/utils'],
    shared: ['utils.cn', 'utils.createContext', 'utils.pressable'],
    peerDependencies: {
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
