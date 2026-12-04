import type { Manifest } from '@mielui/svelte/_manifest/types';

/**
 * Sheet -- side-anchored slide-in panel built on ui-sdk's Dialog. ui-sdk owns
 * the top layer, focus, dismissal, inert page, and scroll lock; the slide is a
 * CSS transition on `data-starting-style` and `data-ending-style`.
 *
 * Version history:
 *   1.0.0 -- initial manifest. Sheet-content consumes `_internal/overlay`
 *           (resolves F-30). The public component API (Root, Content,
 *           Trigger, Title, Description, Header, Footer, Close) and the
 *           `side`/`allowClickOutside` props are stable.
 *   1.1.1 -- the panel takes the modal elevation, like Dialog and Drawer.
 *   1.2.0 -- Built on ui-sdk's Dialog. The panel opens in the top layer
 *           without a portal.
 *   2.0.0 -- Trigger no longer takes `id`; ui-sdk assigns it for the panel's
 *           ARIA references. An outside press closes through `onOpenChange`,
 *           like Dialog.
 */
export const manifest: Manifest = {
    name: 'sheet',
    version: '2.0.0',
    visibility: 'public',
    description:
        'Modal panel that slides in from the left or right edge, with focus trap, inert background, nested-overlay coordination, and a footer on the outer frame.',
    role: 'dialog',
    files: [
        'components/sheet/sheet.svelte',
        'components/sheet/sheet-content.svelte',
        'components/sheet/sheet-trigger.svelte',
        'components/sheet/sheet-title.svelte',
        'components/sheet/sheet-description.svelte',
        'components/sheet/sheet-header.svelte',
        'components/sheet/sheet-footer.svelte',
        'components/sheet/sheet-close.svelte',
        'components/sheet/context.ts',
        'components/sheet/index.ts',
        'components/sheet/manifest.ts'
    ],
    components: ['_internal/utils', 'button', 'typography'],
    shared: [
        'components/_internal/button-attributes',
        'components/_internal/overlay-close',
        'components/_internal/surface',
        'hugeicons-icon',
        'utils.cn',
        'utils.createContext'
    ],
    peerDependencies: {
        '@hugeicons/core-free-icons': '^4.3.0',
        cnfast: '^0.0.8',
        svelte: '^5.56.0',
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24'
    }
};
