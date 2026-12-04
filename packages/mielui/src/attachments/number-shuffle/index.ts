import { tick } from 'svelte';
import type { Attachment } from 'svelte/attachments';
import { createRollRenderer } from './render';

export type NumberShuffleOptions = {
    /** Number to show. A new value rolls from the one the element showed last. */
    readonly value: number;
    /** Formats each frame of the roll. Defaults to `String(value)`. */
    readonly format?: (value: number) => string;
    /** Milliseconds the roll runs. Defaults to twice the theme's panel duration. */
    readonly duration?: number;
};

type ShownNumber = {
    readonly value: number;
    readonly width: number;
    readonly font: string;
};

const shownNumbers = new WeakMap<HTMLElement, ShownNumber>();

function decimalPlaces(value: number) {
    const [coefficient, exponent = '0'] = String(value).split('e');
    const fraction = coefficient.split('.')[1]?.length ?? 0;
    return Math.min(10, Math.max(0, fraction - Number(exponent)));
}

/**
 * Rolls a number's digits to its new value. Options are read when the attachment runs, so
 * `{@attach numberShuffle({ value })}` re-attaches on every change and continues from the
 * number the element showed last.
 */
export function numberShuffle(options: NumberShuffleOptions): Attachment<HTMLElement> {
    return (node) => {
        return attachNumberShuffle(node, options);
    };
}

function attachNumberShuffle(node: HTMLElement, options: NumberShuffleOptions) {
    const { value, format: formatValue, duration } = options;
    const shown = shownNumbers.get(node);
    let current = shown?.value ?? 0;
    let frame = 0;
    let revision = 0;
    let disposed = false;
    let reservedWidth = shown?.width ?? node.getBoundingClientRect().width;
    const original = {
        position: node.style.position,
        display: node.style.display,
        minWidth: node.style.minWidth,
        fontVariantNumeric: node.style.fontVariantNumeric
    };
    const sourceFill = node.style.getPropertyValue('-webkit-text-fill-color');
    const sourceFillPriority = node.style.getPropertyPriority('-webkit-text-fill-color');
    let fontSignature = shown?.font ?? '';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const visual = document.createElement('span');
    visual.className =
        'pointer-events-none absolute inset-0 flex items-center justify-center whitespace-pre tabular-nums';
    visual.setAttribute('aria-hidden', 'true');
    visual.setAttribute('data-number-shuffle-visual', '');
    visual.inert = true;
    visual.style.setProperty('-webkit-text-fill-color', 'currentColor');
    const renderer = createRollRenderer(visual);

    function format(shownValue: number) {
        return formatValue ? formatValue(shownValue) : String(shownValue);
    }

    function target() {
        return Number.isFinite(value) ? value : 0;
    }

    function readDuration() {
        const token = getComputedStyle(node).getPropertyValue('--motion-duration-panel').trim();
        const amount = Number.parseFloat(token);
        if (reduced.matches || amount === 0) {
            return 0;
        }
        if (duration !== undefined && Number.isFinite(duration)) {
            return Math.max(0, duration);
        }
        const milliseconds = token.endsWith('ms') ? amount : amount * 1000;
        return Number.isFinite(milliseconds) ? milliseconds * 2 : 480;
    }

    function synchronizeSurface() {
        const appearance = getComputedStyle(node);
        const nextFont = `${appearance.font} ${appearance.letterSpacing}`;
        if (nextFont !== fontSignature) {
            fontSignature = nextFont;
            node.style.minWidth = original.minWidth;
            reservedWidth = 0;
        }
        node.style.setProperty('-webkit-text-fill-color', 'transparent');
        if (appearance.position === 'static') {
            node.style.position = 'relative';
        }
        if (appearance.display === 'inline') {
            node.style.display = 'inline-block';
        }
        node.style.fontVariantNumeric = 'tabular-nums';
        reservedWidth = Math.max(reservedWidth, node.getBoundingClientRect().width);
        node.style.minWidth = `${reservedWidth}px`;
        if (!node.contains(visual)) {
            node.append(visual);
        }
    }

    function settle() {
        revision += 1;
        cancelAnimationFrame(frame);
        current = target();
        synchronizeSurface();
        renderer.settle(format(current));
    }

    async function animate() {
        const change = ++revision;
        cancelAnimationFrame(frame);
        await tick();
        if (disposed || change !== revision) {
            return;
        }
        synchronizeSurface();
        const end = target();
        const start = current;
        const duration = readDuration();
        if (duration === 0 || start === end) {
            settle();
            return;
        }
        const direction = Math.sign(end - start);
        const precision = decimalPlaces(end);
        const started = performance.now();
        function advance(now: number) {
            if (disposed || change !== revision) {
                return;
            }
            const progress = Math.min(1, (now - started) / duration);
            current = start + (end - start) * (1 - (1 - progress) ** 3);
            if (progress < 1) {
                renderer.roll(current, direction, precision, format);
                frame = requestAnimationFrame(advance);
            } else {
                current = end;
                renderer.settle(format(end));
            }
        }
        advance(started);
    }

    let themeDuration = readDuration();
    const observer = new MutationObserver((records) => {
        if (
            node.style.getPropertyValue('-webkit-text-fill-color') !== 'transparent' ||
            records.some((record) => record.target !== node || record.attributeName === 'class')
        ) {
            synchronizeSurface();
        }
        const next = readDuration();
        if (next !== themeDuration) {
            themeDuration = next;
            if (next === 0) {
                settle();
            }
        }
    });
    let ancestor: HTMLElement | null = node;
    while (ancestor) {
        observer.observe(ancestor, { attributes: true, attributeFilter: ['class', 'style'] });
        ancestor = ancestor.parentElement;
    }
    const resize = new ResizeObserver(() => {
        const appearance = getComputedStyle(node);
        if (`${appearance.font} ${appearance.letterSpacing}` !== fontSignature) {
            synchronizeSurface();
        }
    });
    resize.observe(node);
    reduced.addEventListener('change', settle);
    void animate();

    return () => {
        shownNumbers.set(node, {
            value: current,
            width: reservedWidth,
            font: fontSignature
        });
        disposed = true;
        revision += 1;
        cancelAnimationFrame(frame);
        observer.disconnect();
        resize.disconnect();
        reduced.removeEventListener('change', settle);
        visual.remove();
        Object.assign(node.style, original);
        if (node.style.getPropertyValue('-webkit-text-fill-color') === 'transparent') {
            node.style.setProperty('-webkit-text-fill-color', sourceFill, sourceFillPriority);
        }
    };
}
