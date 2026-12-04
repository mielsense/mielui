import { render, screen } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import ColorPickerTriggerFixture from '../../fixtures/ColorPickerTriggerFixture.svelte';

describe('ColorPicker.Trigger', () => {
    it('forwards button attributes and merges classes', () => {
        render(ColorPickerTriggerFixture);

        const trigger = screen.getByTestId('accent');

        expect(trigger.tagName).toBe('BUTTON');
        expect(trigger).toHaveAttribute('name', 'accent');
        expect(trigger).toHaveAttribute('data-size', 'sm');
        expect(trigger).toBeDisabled();
        expect(trigger).toHaveClass('custom-trigger');
        expect(trigger).toHaveAttribute('aria-label', 'Accent: #ff0000');
    });

    it('binds the rendered button element', () => {
        const onelement = vi.fn();

        render(ColorPickerTriggerFixture, { props: { onelement } });

        expect(onelement).toHaveBeenLastCalledWith(screen.getByTestId('accent'));
    });
});
