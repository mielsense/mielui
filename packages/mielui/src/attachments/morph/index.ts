import { tick } from 'svelte';
import type { Attachment } from 'svelte/attachments';
import { type MorphDraw, svgDraw, textDraw } from './draw';

export type MorphOptions = {
    /** Changing it morphs what the element drew last into its new content. */
    readonly key: unknown;
    /** Milliseconds the morph runs. Defaults to 220. */
    readonly duration?: number;
};

type DrawnMorph = {
    readonly key: unknown;
    readonly nodes: ChildNode[];
};

const drawnMorphs = new WeakMap<HTMLElement, DrawnMorph>();

/**
 * Morphs an element's icon or text into its new content when `key` changes. Options are read
 * when the attachment runs, so `{@attach morph({ key })}` re-attaches on every change and morphs
 * from what the element drew last.
 */
export function morph(options: MorphOptions): Attachment<HTMLElement> {
    return (node) => {
        return attachMorph(node, options);
    };
}

function attachMorph(node: HTMLElement, options: MorphOptions) {
    const { key, duration = 220 } = options;
    const drawn = drawnMorphs.get(node);
    const keyChanged = drawn !== undefined && !Object.is(drawn.key, key);
    let frame = 0;
    let revision = 0;
    let disposed = false;
    const originalPosition = node.style.position;
    const originalColor = node.style.color;
    const hiddenSvgs = new Map<SVGSVGElement, string>();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    visual.setAttribute('data-morph-visual', '');
    visual.inert = true;
    Object.assign(visual.style, {
        position: 'absolute',
        inset: '0',
        display: 'grid',
        placeItems: 'center',
        pointerEvents: 'none',
        lineHeight: 'inherit'
    });
    if (getComputedStyle(node).position === 'static') {
        node.style.position = 'relative';
    }

    function read() {
        for (const [svg, opacity] of hiddenSvgs) {
            if (!node.contains(svg)) {
                svg.style.opacity = opacity;
                hiddenSvgs.delete(svg);
            }
        }
        const svg = [...node.querySelectorAll<SVGSVGElement>('svg')].find(
            (svg) => !visual.contains(svg)
        );
        if (svg) {
            if (!hiddenSvgs.has(svg)) {
                hiddenSvgs.set(svg, svg.style.opacity);
            }
            const clone = svg.cloneNode(true) as SVGSVGElement;
            clone.style.opacity = '1';
            clone.style.visibility = 'visible';
            clone.style.width = '100%';
            clone.style.height = '100%';
            svg.style.opacity = '0';
            return clone;
        }
        return [...node.childNodes]
            .filter((child) => child !== visual)
            .map((child) => child.textContent ?? '')
            .join('');
    }

    function syncColor() {
        node.style.color = originalColor;
        const hasSvg = [...node.querySelectorAll('svg')].some((svg) => !visual.contains(svg));
        visual.style.color = hasSvg ? 'inherit' : getComputedStyle(node).color;
        if (!hasSvg) {
            node.style.color = 'transparent';
        }
    }

    function render(value: SVGSVGElement | string) {
        visual.replaceChildren(value);
    }

    syncColor();
    const content = read();
    if (keyChanged) {
        visual.replaceChildren(...drawn.nodes);
    } else {
        render(content);
    }
    node.append(visual);

    async function animate() {
        const current = ++revision;
        cancelAnimationFrame(frame);
        await tick();
        if (disposed || current !== revision) {
            return;
        }
        syncColor();
        const target = read();
        const themeDuration = getComputedStyle(node).getPropertyValue('--motion-duration-panel');
        if (
            reduced.matches ||
            Number.parseFloat(themeDuration) === 0 ||
            !Number.isFinite(duration) ||
            duration <= 0
        ) {
            render(target);
            return;
        }
        const existing = [...visual.querySelectorAll<SVGSVGElement>(':scope > svg')];
        const source = existing[0];
        let draw: MorphDraw;
        if (source && target instanceof SVGSVGElement) {
            const svg = svgDraw(visual, existing, target);
            if (!svg) {
                render(target);
                return;
            }
            draw = svg;
        } else {
            draw = textDraw(visual, target);
        }
        draw(0);
        const start = performance.now();
        function step(now: number) {
            if (disposed || current !== revision) {
                return;
            }
            const progress = Math.min(1, (now - start) / duration);
            draw(1 - (1 - progress) ** 4);
            if (progress < 1) {
                frame = requestAnimationFrame(step);
            } else {
                render(target);
            }
        }
        frame = requestAnimationFrame(step);
    }

    function settle() {
        revision += 1;
        cancelAnimationFrame(frame);
        syncColor();
        render(read());
    }

    let themeDuration = getComputedStyle(node).getPropertyValue('--motion-duration-panel');
    const themeObserver = new MutationObserver((records) => {
        const nextDuration = getComputedStyle(node).getPropertyValue('--motion-duration-panel');
        if (nextDuration !== themeDuration) {
            themeDuration = nextDuration;
            settle();
        } else if (
            records.some((record) => record.target !== node || record.attributeName === 'class')
        ) {
            syncColor();
        }
    });
    let ancestor: HTMLElement | null = node;
    while (ancestor) {
        themeObserver.observe(ancestor, { attributes: true, attributeFilter: ['class', 'style'] });
        ancestor = ancestor.parentElement;
    }

    reduced.addEventListener('change', settle);
    if (keyChanged) {
        void animate();
    }

    return () => {
        drawnMorphs.set(node, {
            key,
            nodes: [...visual.childNodes]
        });
        themeObserver.disconnect();
        disposed = true;
        revision += 1;
        cancelAnimationFrame(frame);
        visual.remove();
        node.style.position = originalPosition;
        node.style.color = originalColor;
        for (const [svg, opacity] of hiddenSvgs) {
            svg.style.opacity = opacity;
        }
        hiddenSvgs.clear();
        reduced.removeEventListener('change', settle);
    };
}
