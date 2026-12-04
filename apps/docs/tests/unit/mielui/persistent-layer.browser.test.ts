import { __setActiveToastStateForTests, toast } from '@mielui/svelte/components/toast/lib.svelte';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import DialogToasterFixture from '../../fixtures/DialogToasterFixture.svelte';
import { transitionsSettled } from '../../test-utils';

beforeEach(() => {
    __setActiveToastStateForTests(undefined);
});

afterEach(() => {
    __setActiveToastStateForTests(undefined);
});

it('keeps a toast action clickable over an open dialog without closing it', async () => {
    let undone = 0;
    render(DialogToasterFixture, { open: true });
    await expect.element(page.getByRole('dialog')).toBeVisible();
    await transitionsSettled();

    toast.success('Archived project', {
        persistent: true,
        actions: [
            {
                label: 'Undo',
                callback: () => {
                    undone += 1;
                }
            }
        ]
    });
    const undo = page.getByRole('button', { name: 'Undo' });
    await expect.element(undo).toBeVisible();
    await transitionsSettled();

    const button = undo.element();
    expect(button.closest('[inert]')).toBeNull();
    const rect = button.getBoundingClientRect();
    const topmost = document.elementFromPoint(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2
    );
    expect(button.contains(topmost)).toBe(true);

    await undo.click();

    expect(undone).toBe(1);
    await expect.element(page.getByRole('dialog')).toBeVisible();
    expect(page.getByText('Dialog Title').element().isConnected).toBe(true);
});
