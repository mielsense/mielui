import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'composer',
    version: '1.1.0',
    visibility: 'public',
    description:
        'Controlled agent-message form with autoresizing input, toolbar, and send/stop action.',
    files: [
        'components/composer/composer.svelte',
        'components/composer/composer-header.svelte',
        'components/composer/composer-input.svelte',
        'components/composer/composer-toolbar.svelte',
        'components/composer/composer-actions.svelte',
        'components/composer/composer-footer.svelte',
        'components/composer/composer-submit.svelte',
        'components/composer/context.ts',
        'components/composer/index.ts',
        'components/composer/manifest.ts'
    ],
    components: ['_internal/utils', 'button', 'spinner', 'toolbar'],
    shared: [
        'components/_internal/button-attributes',
        'components/_internal/submission.svelte',
        'components/_internal/surface',
        'hugeicons-icon',
        'transition',
        'utils.cn',
        'utils.createContext'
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
