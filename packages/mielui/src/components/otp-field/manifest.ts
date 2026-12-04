import type { Manifest } from '@mielui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'otp-field',
    version: '3.0.0',
    visibility: 'public',
    description: 'Accessible one-time code input with customizable visual cells.',
    files: [
        'components/otp-field/index.ts',
        'components/otp-field/otp-field-cell.svelte',
        'components/otp-field/otp-field-group.svelte',
        'components/otp-field/otp-field-separator.svelte',
        'components/otp-field/otp-field.svelte',
        'components/otp-field/manifest.ts'
    ],
    components: ['_internal/utils'],
    shared: ['components/_internal/caret', 'utils.cn'],
    peerDependencies: {
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
