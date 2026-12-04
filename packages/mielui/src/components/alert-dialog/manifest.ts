import type { Manifest } from '@mielui/svelte/_manifest/types';

/**
 * Alert Dialog.
 *
 *   2.0.0 -- Root renders ui-sdk's Alert Dialog through Dialog, so it opens in
 *           the top layer and outside presses never dismiss it.
 */
export const manifest: Manifest = {
    name: 'alert-dialog',
    version: '2.0.0',
    visibility: 'public',
    description:
        'Confirmation dialog with role="alertdialog". Outside clicks never dismiss it, focus starts on Close, and Close and Confirm replace the corner close button.',
    role: 'alertdialog',
    files: [
        'components/alert-dialog/alert-dialog.svelte',
        'components/alert-dialog/alert-dialog-trigger.svelte',
        'components/alert-dialog/alert-dialog-content.svelte',
        'components/alert-dialog/alert-dialog-header.svelte',
        'components/alert-dialog/alert-dialog-title.svelte',
        'components/alert-dialog/alert-dialog-description.svelte',
        'components/alert-dialog/alert-dialog-footer.svelte',
        'components/alert-dialog/alert-dialog-close.svelte',
        'components/alert-dialog/alert-dialog-confirm.svelte',
        'components/alert-dialog/index.ts',
        'components/alert-dialog/manifest.ts'
    ],
    components: ['_internal/utils', 'dialog', 'button', 'typography'],
    shared: ['utils.cn'],
    peerDependencies: {
        cnfast: '^0.0.8',
        svelte: '^5.56.0',
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24'
    }
};
