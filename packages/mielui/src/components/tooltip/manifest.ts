import type { Manifest } from '@mielui/svelte/_manifest/types';

/**
 * Tooltip.
 *
 * 2.1.0 -- in-place re-labels (e.g. Copy→Copied) roll via @scritto/core.
 * 2.2.0 -- the pointer waits 500ms; keyboard focus opens at once, and `delay`
 *          applies to the pointer only.
 * 3.0.0 -- Built on ui-sdk's Tooltip. Trigger is the focusable Button and takes
 *          a `render` snippet to carry another trigger. Each Root opens its own
 *          tooltip in the top layer; Provider shares one tooltip, owns its
 *          timing through `delay`/`closeDelay`, and keeps the rolling re-label,
 *          which now loads @scritto/core on demand.
 */
export const manifest: Manifest = {
    name: 'tooltip',
    version: '3.0.0',
    visibility: 'public',
    description:
        'Hover and focus hints built on ui-sdk, with role="tooltip", a 500ms pointer delay, immediate keyboard focus, and an optional Provider that shares one rolling bubble.',
    role: 'tooltip',
    files: [
        'components/tooltip/tooltip.svelte',
        'components/tooltip/tooltip-provider.svelte',
        'components/tooltip/context.ts',
        'components/tooltip/text.ts',
        'components/tooltip/tooltip-content.svelte',
        'components/tooltip/tooltip-trigger.svelte',
        'components/tooltip/index.ts',
        'components/tooltip/manifest.ts'
    ],
    components: ['button'],
    shared: ['transition', 'components/_internal/surface', 'utils.cn', 'utils.createContext'],
    peerDependencies: {
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        '@scritto/core': '^0.1.0',
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
