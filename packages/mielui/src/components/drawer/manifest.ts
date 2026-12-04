import type { Manifest } from '@mielui/svelte/_manifest/types';

/**
 * Drawer.
 *
 *   2.0.0 -- Built on ui-sdk's Drawer instead of vaul-svelte. Root takes
 *           `side` instead of `direction` and dropped `handleOnly`,
 *           `closeThreshold`, `repositionInputs`, and `nested`; Portal is
 *           gone because the drawer opens in the top layer. Content is the
 *           swiped panel and its outer gap dismisses like the backdrop.
 */
export const manifest: Manifest = {
    name: 'drawer',
    version: '2.0.0',
    visibility: 'public',
    description: 'Swipeable edge panel with accessible focus management and direct manipulation.',
    files: [
        'components/drawer/drawer-overlay.svelte',
        'components/drawer/drawer-description.svelte',
        'components/drawer/drawer-handle.svelte',
        'components/drawer/drawer-footer.svelte',
        'components/drawer/drawer-close.svelte',
        'components/drawer/drawer-content.svelte',
        'components/drawer/drawer-root.svelte',
        'components/drawer/drawer-body.svelte',
        'components/drawer/drawer-title.svelte',
        'components/drawer/index.ts',
        'components/drawer/context.ts',
        'components/drawer/drawer-trigger.svelte',
        'components/drawer/drawer-header.svelte',
        'components/drawer/manifest.ts'
    ],
    components: ['_internal/utils', 'button', 'typography'],
    shared: ['components/_internal/surface', 'utils.cn', 'utils.pressable', 'utils.createContext'],
    peerDependencies: {
        cnfast: '^0.0.8',
        svelte: '^5.56.0',
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24'
    }
};
