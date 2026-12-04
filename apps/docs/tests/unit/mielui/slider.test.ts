import Slider from '@mielui/svelte/components/slider/slider.svelte';
import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { queryRequired } from '../../test-utils';

function thumbValue(element: HTMLElement) {
    if (!(element instanceof HTMLInputElement)) {
        throw new Error('Expected the slider role on a range input');
    }

    return element.value;
}

describe('Slider', () => {
    it('renders an accessible slider thumb', () => {
        render(Slider, { value: 50, label: 'Volume' });
        expect(thumbValue(screen.getByRole('slider', { name: 'Volume' }))).toBe('50');
    });

    it('shows the label and formatted value in the field variant', () => {
        const { container } = render(Slider, {
            value: 72,
            variant: 'field',
            label: 'Opacity',
            format: (value: number) => `${value}%`
        });
        const thumb = screen.getByRole('slider', { name: 'Opacity' });
        expect(thumb).toHaveAttribute('aria-valuetext', '72%');
        expect(container.querySelector('[data-ui="slider-label"]')).toHaveTextContent('Opacity');
        expect(container.querySelector('[data-ui="slider-value"]')).toHaveTextContent('72%');
        expect(container.querySelector('[data-ui="slider"]')).toHaveAttribute(
            'data-variant',
            'field'
        );
    });

    it('moves the field variant with the keyboard', async () => {
        render(Slider, { value: 400, min: 400, max: 700, step: 100, variant: 'field' });
        const thumb = screen.getByRole('slider');
        thumb.focus();
        await userEvent.keyboard('{ArrowRight}');
        expect(thumbValue(thumb)).toBe('500');
    });

    it('moves ten steps with Shift and an arrow key', async () => {
        render(Slider, { value: 50, variant: 'field' });
        const thumb = screen.getByRole('slider');
        thumb.focus();
        await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}');
        expect(thumbValue(thumb)).toBe('60');
    });

    it('takes a typed value when editable and reports the commit', async () => {
        const onValueCommit = vi.fn();
        render(Slider, {
            value: 20,
            variant: 'field',
            label: 'Opacity',
            editable: true,
            onValueCommit
        });
        const thumb = screen.getByRole('slider', { name: 'Opacity' });
        thumb.focus();
        await userEvent.keyboard('{Enter}');
        const input = screen.getByRole('textbox', { name: 'Opacity value' });
        await userEvent.clear(input);
        await userEvent.type(input, '250px{Enter}');
        expect(thumbValue(thumb)).toBe('100');
        expect(onValueCommit).toHaveBeenLastCalledWith(100);
    });

    it('exposes the supplied value', () => {
        render(Slider, { value: 42 });
        expect(thumbValue(screen.getByRole('slider'))).toBe('42');
    });

    it('exposes minimum and maximum to assistive technology', () => {
        render(Slider, { value: 0, min: -10, max: 200 });
        expect(screen.getByRole('slider')).toHaveAttribute('min', '-10');
        expect(screen.getByRole('slider')).toHaveAttribute('max', '200');
    });

    it('lets an explicit accessible name override label', () => {
        render(Slider, { label: 'Volume', 'aria-label': 'Playback volume' });
        expect(screen.getByRole('slider')).toHaveAccessibleName('Playback volume');
    });

    it('stops keyboard changes at both bounds', async () => {
        render(Slider, { value: 5, min: 0, max: 10 });
        const thumb = screen.getByRole('slider');
        thumb.focus();
        await userEvent.keyboard('{End}{ArrowRight}');
        expect(thumbValue(thumb)).toBe('10');
        await userEvent.keyboard('{Home}{ArrowLeft}');
        expect(thumbValue(thumb)).toBe('0');
    });

    it('applies the configured keyboard step', async () => {
        render(Slider, { value: 0, step: 5 });
        const thumb = screen.getByRole('slider');
        thumb.focus();
        await userEvent.keyboard('{ArrowRight}');
        expect(thumbValue(thumb)).toBe('5');
    });

    it('reports numeric values from keyboard changes', async () => {
        const onValueChange = vi.fn();
        render(Slider, { value: 36, onValueChange });
        screen.getByRole('slider').focus();
        await userEvent.keyboard('{ArrowRight}');
        expect(onValueChange).toHaveBeenCalledWith(37);
    });

    it('removes disabled thumbs from keyboard navigation and disables form values', () => {
        const { container } = render(Slider, { value: 50, disabled: true, name: 'volume' });
        expect(screen.getByRole('slider')).toBeDisabled();
        expect(queryRequired(container, 'input[name="volume"]')).toBeDisabled();
    });

    it('stops the lower endpoint at the upper endpoint', async () => {
        const onValueChange = vi.fn();
        render(Slider, { range: true, value: [20, 70], onValueChange });
        const lower = screen.getAllByRole('slider')[0];
        lower.focus();
        await userEvent.keyboard('{End}');
        expect(thumbValue(lower)).toBe('70');
        expect(onValueChange).toHaveBeenLastCalledWith([70, 70]);
    });

    it('normalizes initial endpoints without reporting an edit', () => {
        const onValueChange = vi.fn();
        render(Slider, { range: true, value: [130, -20], onValueChange });
        const [lower, upper] = screen.getAllByRole('slider');
        expect(thumbValue(lower)).toBe('0');
        expect(thumbValue(upper)).toBe('100');
        expect(onValueChange).not.toHaveBeenCalled();
    });

    it('preserves endpoint labels and ordering in RTL', () => {
        const { container } = render(Slider, {
            range: true,
            value: [20, 70],
            dir: 'rtl',
            thumbLabels: ['Minimum price', 'Maximum price']
        });
        expect(queryRequired(container, '[data-ui="slider"]')).toHaveAttribute('dir', 'rtl');
        expect(screen.getByRole('slider', { name: 'Minimum price' })).toHaveAttribute('max', '70');
        expect(screen.getByRole('slider', { name: 'Maximum price' })).toHaveAttribute('min', '20');
    });
});
