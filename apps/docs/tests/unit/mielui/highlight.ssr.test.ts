import { highlight } from '@mielui/svelte/components/code-block/highlight';
import { describe, expect, it, vi } from 'vitest';

describe('highlight on the server', () => {
    it('loads languages outside the web set as soon as the highlighter loads', async () => {
        await vi.waitFor(() => {
            expect(highlight('def total(items):\n    return 1', 'python')).toContain(
                'hljs-keyword'
            );
        });
        expect(highlight('fn main() {}', 'rust')).toContain('hljs-keyword');
    });
});
