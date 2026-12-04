import type { Manifest } from '@mielui/svelte/_manifest/types';

/**
 * Popover.
 *
 * 1.0.0 -- initial.
 * 2.0.0 (aria fixes):
 *        - popover-title.svelte typo fixed (was breaking aria-labelledby
 *          across every popover-based component).
 *        - popover-content's aria-modal/aria-labelledby now conditional
 *          on role and aria-label.
 *        - popover-content gained role="none" support for wrappers that
 *          don't want any popup semantics.
 *        - popover-content's aria-modal can now be overridden via prop.
 *        - popover-trigger allows aria-controls/aria-label override
 *          (consumer-supplied values now win).
 *        - popover.svelte initializes scoped state with actual prop values
 *          (open/placement/hoverable/delay/closeDelay) -- fixes the
 *          hardcoded `open: false` bug.
 *        - Removed onpointerenter/onpointerleave from PopoverTriggerProps
 *          (button 3.0.0 deleted the typed props; consumers use the
 *          spread attribute path if they need them).
 * 3.0.0 -- Popover.Root gained inert outside-document behavior, enabled by
 *          default for non-hover popovers and safe across nested and portaled
 *          layers. Set inert={false} to preserve non-dialog outside interaction.
 * 3.0.1 -- Inert, focus trap, and scroll lock share the overlay primitives so
 *          nested page overflow containers lock and sibling overlay roots stay
 *          interactive.
 * 3.1.0 -- Content gained `dismissLayer` (default true). Set it false for
 *          triggers that must stay clickable while open; outside pointer
 *          dismissal still applies via `allowClickOutside`.
 * 3.2.0 -- Content registers its Escape layer one rank above the enclosing
 *          overlay, so menus opened inside a dialog or sheet peel before
 *          their host instead of closing it.
 * 3.2.1 -- Trigger renders the chevron its `icon` prop always described.
 * 3.3.0 -- Content uses the float frame. Positioning and hover-close timers
 *          moved to position.svelte.ts and track the viewport only while
 *          open. The panel carries its resolved `data-placement`, so it
 *          scales from its trigger's side. PopoverState dropped the unused
 *          `trigger`, `focusedElement`, `onclick`, `hovering`, and
 *          `focusedInside` fields.
 * 4.0.0 -- Built on ui-sdk's Popover. The panel opens in the top layer, so
 *          Content dropped `portal` and `dismissLayer`, and Root dropped the
 *          exported `PopoverState`. `refElement` takes an element or any
 *          object with `getBoundingClientRect()`. Motion reads ui-sdk's
 *          `data-starting-style` and `data-ending-style`.
 */
export const manifest: Manifest = {
    name: 'popover',
    version: '4.0.0',
    visibility: 'public',
    description:
        'Top-layer floating content built on ui-sdk. Click or hover triggers, Title/Content subparts, modal or focus-trapped modes, click-outside and Escape dismiss.',
    role: 'dialog',
    files: [
        'components/popover/popover.svelte',
        'components/popover/popover-trigger.svelte',
        'components/popover/popover-content.svelte',
        'components/popover/popover-title.svelte',
        'components/popover/context.ts',
        'components/popover/placement.ts',
        'components/popover/index.ts',
        'components/popover/manifest.ts'
    ],
    components: ['button'],
    shared: [
        'components/_internal/button-attributes',
        'components/_internal/surface',
        'hugeicons-icon',
        'utils.cn',
        'utils.createContext'
    ],
    peerDependencies: {
        '@ui-sdk/core': '0.1.0-beta.24',
        '@ui-sdk/svelte': '0.1.0-beta.24',
        '@hugeicons/core-free-icons': '^4.3.0',
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
