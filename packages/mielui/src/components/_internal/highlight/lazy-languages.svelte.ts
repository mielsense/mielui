import type { HLJSApi } from 'highlight.js';

let loaded = $state(false);
let requested = false;

/**
 * Starts loading the languages outside the web set once. The server calls it when the
 * highlighter loads, so they are ready before the first render.
 */
export function loadExtraLanguages(hljs: HLJSApi) {
    if (requested) {
        return;
    }
    requested = true;
    import('./extra-languages')
        .then((module) => {
            module.registerExtraLanguages(hljs);
            loaded = true;
        })
        .catch(() => {
            requested = false;
        });
}

/**
 * Whether the languages outside the web set are registered. The first call starts loading them,
 * and a `$derived` that read `false` reruns when they arrive.
 */
export function extraLanguagesReady(hljs: HLJSApi): boolean {
    loadExtraLanguages(hljs);

    return loaded;
}
