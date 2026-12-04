import { Progress } from '@mielui/svelte/components/progress';
import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';

describe('Progress', () => {
    it('exposes the clamped value as a progressbar', () => {
        render(Progress, {
            props: {
                value: 140,
                max: 200,
                'aria-label': 'Upload'
            }
        });
        const bar = screen.getByRole('progressbar', { name: 'Upload' });

        expect(bar).toHaveAttribute('data-ui', 'progress');
        expect(bar).toHaveAttribute('aria-valuemin', '0');
        expect(bar).toHaveAttribute('aria-valuemax', '200');
        expect(bar).toHaveAttribute('aria-valuenow', '140');
    });

    it('clamps values outside the range', () => {
        render(Progress, {
            props: {
                value: -20,
                'aria-label': 'Upload'
            }
        });

        expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
    });

    it('leaves out the current value when indeterminate', () => {
        render(Progress, {
            props: {
                value: 40,
                indeterminate: true,
                'aria-label': 'Upload'
            }
        });
        const bar = screen.getByRole('progressbar');

        expect(bar).not.toHaveAttribute('aria-valuenow');
        expect(bar).toHaveAttribute('data-indeterminate');
    });
});
