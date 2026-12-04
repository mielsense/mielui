import { getCssDuration } from '@mielui/svelte/transition';
import { cn } from '@mielui/svelte/utils';
import type { Scritto } from '@scritto/core';
import type { Attachment } from 'svelte/attachments';

export function tooltipContentClass(className: string) {
    return cn(
        className,
        'mielui-tooltip origin-(--transform-origin) data-starting-style:opacity-0 data-starting-style:[transform:scale(0.94)] data-ending-style:opacity-0 data-ending-style:[transform:scale(0.94)] data-instant:transition-none motion-reduce:transition-none'
    );
}

/** Reports the element's text with whitespace collapsed, now and whenever it changes. */
export function trackText(onchange: (text: string) => void): Attachment<HTMLElement> {
    return (element) => {
        const sync = () => {
            onchange((element.textContent ?? '').replace(/\s+/g, ' ').trim());
        };
        sync();
        const observer = new MutationObserver(sync);
        observer.observe(element, {
            childList: true,
            characterData: true,
            subtree: true
        });

        return () => {
            observer.disconnect();
        };
    };
}

/**
 * Shows text in `element`. A single word that changes while the key stays the same rolls
 * through Scritto once it has loaded; a new key, several words, or reduced motion replace
 * the text at once.
 */
export function createRollingText(element: HTMLElement) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let roller: Scritto | undefined;
    let shownKey: unknown;

    import('@scritto/core')
        .then(() => {
            roller = document.createElement('scritto-text');
        })
        .catch(() => {});

    return (text: string, key: unknown) => {
        const reduced = reducedMotion.matches;
        const duration = getCssDuration(element, '--motion-duration-panel', 180);
        const sameKey = shownKey === key;
        shownKey = key;

        if (!roller || reduced || duration <= 0 || /\s/.test(text)) {
            element.textContent = text;
            return;
        }

        roller.setOptions({
            transition: {
                duration
            }
        });
        if (roller.parentNode !== element) {
            const shownText = element.textContent ?? '';
            element.replaceChildren(roller);
            roller.value = shownText;
        }
        if (sameKey) {
            roller.update(text);
        } else {
            roller.value = text;
        }
    };
}
