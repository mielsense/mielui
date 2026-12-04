import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import DataTableFiltersFixture from '../../fixtures/DataTableFiltersFixture.svelte';

describe('DataTable.Filters', () => {
    it('shows the English reset button while a filter is active', () => {
        render(DataTableFiltersFixture);

        expect(screen.getByRole('button', { name: 'Reset' })).toBeInTheDocument();
    });

    it('reads the reset button text from labels', () => {
        render(DataTableFiltersFixture, {
            props: {
                labels: {
                    reset: 'Réinitialiser'
                }
            }
        });

        expect(screen.getByRole('button', { name: 'Réinitialiser' })).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Reset' })).toBeNull();
    });
});
