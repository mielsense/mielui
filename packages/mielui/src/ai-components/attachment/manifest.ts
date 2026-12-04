import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'attachment',
    version: '1.1.0',
    visibility: 'public',
    description:
        'Validated local-file picker with drag and drop, previews, status, and progress display.',
    files: [
        'components/attachment/attachment.svelte',
        'components/attachment/validation.ts',
        'components/attachment/attachment-trigger.svelte',
        'components/attachment/attachment-list.svelte',
        'components/attachment/attachment-item.svelte',
        'components/attachment/file-icon.ts',
        'components/attachment/context.ts',
        'components/attachment/index.ts',
        'components/attachment/manifest.ts'
    ],
    components: ['_internal/utils', 'button', 'spinner', 'toolbar'],
    shared: [
        'components/_internal/button-attributes',
        'hugeicons-icon',
        'utils.cn',
        'utils.createContext',
        'transition'
    ],
    peerDependencies: {
        '@hugeicons/core-free-icons': '^4.3.0',
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        cnfast: '^0.0.8',
        svelte: '^5.56.0',
        'tailwind-merge': '^3.0.0'
    }
};
