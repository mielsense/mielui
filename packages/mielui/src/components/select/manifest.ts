import type { Manifest } from '@mielui/svelte/_manifest/types';

/**
 * Select.
 *
 * 1.0.0 -- initial.
 * 2.0.0 a11y fixes:
 *        - select-trigger always sets aria-label (robust fallback).
 *        - aria-modal no longer applied for role="listbox" (only
 *          dialog/alertdialog get it).
 * 3.0.0 Built on ui-sdk's Select. The list opens in the top layer, and an
 *        empty single value maps to ui-sdk's `null`. The trigger styles
 *        its open state with `data-open`.
 */
export const manifest: Manifest = {
    name: 'select',
    version: '3.0.0',
    visibility: 'public',
    description:
        'Listbox-based single or multiple select with bindable value and Trigger/Value/Content/Item/Label subparts.',
    role: 'listbox',
    files: [
        'components/select/select.svelte',
        'components/select/select-trigger.svelte',
        'components/select/select-value.svelte',
        'components/select/select-content.svelte',
        'components/select/select-item.svelte',
        'components/select/select-label.svelte',
        'components/select/context.ts',
        'components/select/index.ts',
        'components/select/manifest.ts'
    ],
    components: ['_internal/utils', 'popover', 'button'],
    shared: [
        'components/_internal/button-attributes',
        'components/_internal/surface',
        'hugeicons-icon',
        'utils.cn',
        'utils.createContext',
        'utils.dynamicWidth',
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
