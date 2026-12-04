import { tick } from 'svelte';

import type { SearchController } from './context';

const morphName = 'docs-search';
const paletteSelector = '[data-ui="command-content"]';

function waitForPalette(timeout: number) {
    return new Promise<void>((resolve) => {
        if (document.querySelector(paletteSelector)) {
            resolve();
            return;
        }
        const observer = new MutationObserver(() => {
            if (document.querySelector(paletteSelector)) {
                finish();
            }
        });
        const timer = setTimeout(finish, timeout);

        function finish() {
            observer.disconnect();
            clearTimeout(timer);
            resolve();
        }

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    });
}

function visibleTrigger() {
    const triggers = document.querySelectorAll<HTMLElement>('[data-search-trigger]');

    return Array.from(triggers).find((trigger) => trigger.checkVisibility());
}

/**
 * Opens the search palette. When the browser supports view transitions and motion is on,
 * the search trigger grows into the palette instead of the palette appearing on its own.
 */
export function openSearch(search: SearchController, source?: EventTarget | null) {
    const trigger = source instanceof HTMLElement ? source : visibleTrigger();
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!trigger || reducedMotion || !document.startViewTransition) {
        search.open = true;
        return;
    }

    const root = document.documentElement;
    trigger.style.viewTransitionName = morphName;
    root.dataset.searchMorph = '';

    const transition = document.startViewTransition(async () => {
        trigger.style.viewTransitionName = '';
        search.open = true;
        await tick();
        await waitForPalette(400);
    });

    transition.finished.finally(() => {
        trigger.style.viewTransitionName = '';
        delete root.dataset.searchMorph;
    });
}
