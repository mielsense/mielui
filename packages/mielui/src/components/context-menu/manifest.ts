import type { Manifest } from '@mielui/svelte/_manifest/types';

/**
 * Context menu.
 *
 * 2.0.0 Built on the ui-sdk menu. The menu renders in the top layer.
 */
export const manifest: Manifest = {
    name: 'context-menu',
    version: '2.0.0',
    visibility: 'public',
    description:
        'Contextual menu opened by right-click, long-press, or the keyboard, with submenus and checkbox items.',
    role: 'menu',
    files: [
        'components/context-menu/context-menu.svelte',
        'components/context-menu/context-menu-trigger.svelte',
        'components/context-menu/context-menu-content.svelte',
        'components/context-menu/context-menu-item.svelte',
        'components/context-menu/context-menu-checkbox-item.svelte',
        'components/context-menu/context-menu-separator.svelte',
        'components/context-menu/context-menu-sub.svelte',
        'components/context-menu/context-menu-sub-trigger.svelte',
        'components/context-menu/context-menu-sub-content.svelte',
        'components/context-menu/context.ts',
        'components/context-menu/index.ts',
        'components/context-menu/manifest.ts'
    ],
    components: ['_internal/utils', 'button'],
    shared: [
        'components/_internal/button-attributes',
        'components/_internal/surface',
        'hugeicons-icon',
        'utils.cn',
        'utils.createContext',
        'utils.travelingHighlight'
    ],
    peerDependencies: {
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        '@hugeicons/core-free-icons': '^4.3.0',
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
