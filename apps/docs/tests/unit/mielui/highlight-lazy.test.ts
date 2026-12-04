import { highlight } from '@mielui/svelte/components/code-block/highlight';
import { describe, expect, it, vi } from 'vitest';

describe('highlight language loading in the browser', () => {
    it('highlights the web set at once', () => {
        expect(highlight('const total: number = 1;', 'ts')).toContain('hljs-keyword');
        expect(highlight('<p class="x">hi</p>', 'html')).toContain('hljs-name');
        expect(highlight('{#if open}<b>{label}</b>{/if}', 'svelte')).toContain('hljs-keyword');
    });

    it('shows other languages as escaped plain text until they load, then highlights them', async () => {
        const code = 'def total(items):\n    return len(items) > 0';

        expect(highlight(code, 'python')).toBe('def total(items):\n    return len(items) &gt; 0');

        await vi.waitFor(() => {
            expect(highlight(code, 'python')).toContain('hljs-keyword');
        });
        expect(highlight('SELECT 1', 'sql')).toContain('hljs-keyword');
    });
});
