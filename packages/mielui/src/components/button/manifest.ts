import type { Manifest } from '@mielui/svelte/_manifest/types';

/**
 * Button is the stability anchor of the mielui library.
 * Fan-in ~12 -- every interactive component pulls it.
 *
 * Version history:
 *   1.0.0 -- initial state.
 *   2.0.0:
 *           - Rename `onhover` -> `onpointerenter` (DOM-aligned naming).
 *           - Rename `onhoverend` -> `onpointerleave`.
 *           - DOM event listener switched from `mouseenter`/`mouseleave`
 *             to `pointerenter`/`pointerleave`.
 *           - Remove the vestigial `ButtonState` exported type.
 *           - Document the `element` union narrowing pattern in JSDoc.
 *   3.0.0:
 *           - Delete the typed `onpointerenter` / `onpointerleave` props
 *             from `ButtonProps` entirely. Empirical grep verification
 *             across the entire codebase showed zero call-sites -- the
 *             hooks were dead API even after the rename. Consumers
 *             needing pointer-event callbacks can pass them through the
 *             standard HTML attribute spread (`...HTMLButtonAttributes`
 *             or `...HTMLAnchorAttributes`); the dedicated typed props
 *             are gone.
 *           - Coordinated with the F-29 collapse of tooltip and
 *             hover-card into popover wrappers.
 *   3.2.0:
 *           - Add the `panel` variant: a clickable Button with Panel-compatible
 *             token fallbacks and no component dependency.
 *   3.3.0:
 *           - Add controlled loading, success, and error faces with stable width.
 *           - Give the outline variant a slightly firmer bottom edge.
 *   3.4.0:
 *           - Give success and error their own tonal surfaces so semantic text
 *             never clashes with the original Button variant background.
 *   3.5.0:
 *           - Add the `quiet` variant for low-emphasis foreground actions without
 *             a background fill or underlined hover treatment.
 *   3.6.0:
 *           - Add the `glow` variant for the headline action.
 *           - Primary, secondary, destructive, and glow are lit pills drawn by
 *             the shared `.mielui-glow` contract.
 *   4.0.0:
 *           - Replace `loadingLabel`, `successLabel`, and `errorLabel` with a
 *             `labels` object typed by `ButtonLabels`.
 *   5.0.0:
 *           - Primary, secondary, and destructive are flat fills by default and
 *             take light only from the theme's edge highlight.
 *           - The `glow` variant stays lit in every theme (`.mielui-glow-lit`).
 *           - `panel` drops its default elevation.
 *   5.0.1:
 *           - Build variants with `tailwind-variants/lite` and merge them
 *             through `cn`, so `tailwind-merge` is no longer a dependency.
 *   6.0.0:
 *           - `onclick` and `onkeydown` receive an event whose `currentTarget`
 *             is the rendered `<button>` or `<a>`.
 */
export const manifest: Manifest = {
    name: 'button',
    version: '6.0.0',
    visibility: 'public',
    description:
        'Click target with eight variants: primary, secondary, glow, ghost, quiet, outline, destructive, and panel. Primary, secondary, and destructive are flat fills; glow is the lit headline action. Quiet matches ghost text color without a hover fill. Supports four sizes and stable loading, success, and error states. Renders as <button> by default or <a> when `href` is provided.',
    files: [
        'components/button/button.svelte',
        'components/button/index.ts',
        'components/button/variants.ts',
        'components/button/manifest.ts'
    ],
    components: ['_internal/utils'],
    shared: ['utils.cn', 'utils.Intent'],
    peerDependencies: {
        cnfast: '^0.0.8',
        'tailwind-variants': '^3.0.0',
        svelte: '^5.56.0'
    }
};
