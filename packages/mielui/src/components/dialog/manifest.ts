import type { Manifest } from '@mielui/svelte/_manifest/types';

/**
 * Dialog -- centered dialog overlay built on ui-sdk's Dialog and Alert Dialog.
 * ui-sdk owns the top layer, focus, dismissal, inert page, scroll lock, and
 * nested stacking; Mielui owns the frame, positioning, and motion classes.
 *
 * Wrapped by `alert-dialog`.
 *
 * Version history:
 *   1.0.0 -- initial manifest. Dialog-content consumes `_internal/overlay`
 *           (resolves F-30). The public component API (Root, Content,
 *           Trigger, Title, Description, Header, Body, Close, Footer,
 *           Confirm) is stable.
 *   1.3.0 -- nested Dialog.Root is first-party: stacked scale, lighter nested
 *           scrim, and one-layer dismiss. Closing a parent clears nested open.
 *   1.3.1 -- Title reuses the shared typography title classes instead of a
 *           hardcoded size, so dialog headings match Card titles.
 *   1.4.0 -- Root takes `labels` to rename the corner close button.
 *   1.4.1 -- Footer renders in place. The theme no longer moves it.
 *   2.0.0 -- Built on ui-sdk. The panel and backdrop open in the top layer
 *           without a portal. The panel behind a nested dialog carries
 *           `data-nested-open` instead of `data-stacked="behind"`, and the
 *           nested backdrop carries ui-sdk's `data-nested`. Motion reads
 *           `data-starting-style` and `data-ending-style`.
 */
export const manifest: Manifest = {
    name: 'dialog',
    version: '2.0.0',
    visibility: 'public',
    description:
        'Centered top-layer dialog built on ui-sdk, with inert background, focus trap, click-outside, nested stacking, and CSS enter and exit motion.',
    role: 'dialog',
    files: [
        'components/dialog/dialog.svelte',
        'components/dialog/dialog-content.svelte',
        'components/dialog/dialog-trigger.svelte',
        'components/dialog/dialog-title.svelte',
        'components/dialog/dialog-description.svelte',
        'components/dialog/dialog-header.svelte',
        'components/dialog/dialog-footer.svelte',
        'components/dialog/dialog-body.svelte',
        'components/dialog/dialog-close.svelte',
        'components/dialog/dialog-confirm.svelte',
        'components/dialog/context.ts',
        'components/dialog/theme-color.ts',
        'components/dialog/index.ts',
        'components/dialog/manifest.ts'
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
