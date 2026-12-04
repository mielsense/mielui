import { flushSync } from 'svelte';

import type { SearchController } from './context';

const morphName = 'docs-search';

function visibleTrigger() {
    const triggers = document.querySelectorAll<HTMLElement>('[data-search-trigger]');

    return Array.from(triggers).find((trigger) => trigger.checkVisibility());
}

/**
 * Opens the search palette. When the palette is already mounted, the browser supports view
 * transitions, and motion is on, the search trigger grows into the palette in one frame.
 */
export function openSearch(search: SearchController, source?: EventTarget | null) {
    const trigger = source instanceof HTMLElement ? source : visibleTrigger();
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!trigger || !search.mounted || reducedMotion || !document.startViewTransition) {
        search.open = true;
        return;
    }

    const root = document.documentElement;
    trigger.style.viewTransitionName = morphName;
    root.dataset.searchMorph = '';

    const transition = document.startViewTransition(() => {
        trigger.style.viewTransitionName = '';
        flushSync(() => {
            search.open = true;
        });
    });

    transition.finished.finally(() => {
        trigger.style.viewTransitionName = '';
        delete root.dataset.searchMorph;
    });
}
