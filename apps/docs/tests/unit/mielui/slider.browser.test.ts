import Slider from '@mielui/svelte/components/slider/slider.svelte';
import { flushSync } from 'svelte';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { queryRequired } from '../../test-utils';

function thumbOf(container: HTMLElement) {
    return queryRequired(container, '[data-ui="slider-thumb"]');
}

function press(target: HTMLElement, type: 'pointerdown' | 'pointerup') {
    const bounds = target.getBoundingClientRect();
    target.dispatchEvent(
        new PointerEvent(type, {
            bubbles: true,
            cancelable: true,
            button: 0,
            pointerId: 1,
            pointerType: 'mouse',
            isPrimary: true,
            clientX: bounds.left + bounds.width / 2,
            clientY: bounds.top + bounds.height / 2
        })
    );
}

describe('Slider -- pointer', () => {
    it('keeps pointer dragging active until release', async () => {
        const { container } = render(Slider, { value: 0 });
        const thumb = thumbOf(container);
        flushSync(() => press(thumb, 'pointerdown'));
        await expect.poll(() => thumb.hasAttribute('data-dragging')).toBe(true);
        flushSync(() => press(thumb, 'pointerup'));
        await expect.poll(() => thumb.hasAttribute('data-dragging')).toBe(false);
    });

    it('ignores pointer dragging when disabled', () => {
        const { container } = render(Slider, { value: 0, disabled: true });
        const thumb = thumbOf(container);
        flushSync(() => press(thumb, 'pointerdown'));
        expect(thumb).not.toHaveAttribute('data-dragging');
    });

    it('moves the nearest thumb to a press on the track', async () => {
        let latest = 0;
        const { container } = render(Slider, {
            value: 0,
            onValueChange: (next: number) => {
                latest = next;
            }
        });
        const track = queryRequired(container, '[data-ui="slider-track"]');
        flushSync(() => press(track, 'pointerdown'));
        flushSync(() => press(track, 'pointerup'));
        await expect.poll(() => latest).toBe(50);
    });
});
