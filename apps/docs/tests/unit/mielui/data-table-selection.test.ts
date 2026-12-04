import Selection from '@mielui/svelte/components/data-table/data-table-selection.svelte';
import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('DataTable.Selection', () => {
    it('renders a named checkbox that reports the next state', async () => {
        const onCheckedChange = vi.fn();
        render(Selection, {
            props: {
                label: 'Select Ada',
                onCheckedChange
            }
        });
        const checkbox = screen.getByRole('checkbox', { name: 'Select Ada' });

        expect(checkbox).toHaveAttribute('aria-checked', 'false');

        await userEvent.setup().click(checkbox);
        expect(onCheckedChange).toHaveBeenCalledTimes(1);
        expect(onCheckedChange).toHaveBeenCalledWith(true);
    });

    it('unchecks a checked row', async () => {
        const onCheckedChange = vi.fn();
        render(Selection, {
            props: {
                label: 'Select Ada',
                checked: true,
                onCheckedChange
            }
        });

        await userEvent.setup().click(screen.getByRole('checkbox'));
        expect(onCheckedChange).toHaveBeenCalledWith(false);
    });

    it('shows the mixed state and checks every row from it', async () => {
        const onCheckedChange = vi.fn();
        render(Selection, {
            props: {
                label: 'Select all rows',
                indeterminate: true,
                onCheckedChange
            }
        });
        const checkbox = screen.getByRole('checkbox', { name: 'Select all rows' });

        expect(checkbox).toHaveAttribute('aria-checked', 'mixed');

        await userEvent.setup().click(checkbox);
        expect(onCheckedChange).toHaveBeenCalledWith(true);
    });

    it('ignores presses while disabled', async () => {
        const onCheckedChange = vi.fn();
        render(Selection, {
            props: {
                label: 'Select Ada',
                disabled: true,
                onCheckedChange
            }
        });

        await userEvent.setup().click(screen.getByRole('checkbox'));
        expect(onCheckedChange).not.toHaveBeenCalled();
    });
});
