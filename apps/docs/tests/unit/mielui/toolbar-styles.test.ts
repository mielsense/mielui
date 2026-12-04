import { toolbarActionClass } from '@mielui/svelte/blocks/toolbar/styles';
import { describe, expect, it } from 'vitest';

describe('Toolbar action styles', () => {
    it('shows the pressed depth look for a selected Button or Link', () => {
        const pressed = toolbarActionClass(undefined, 'depth', true).split(' ');
        const raised = toolbarActionClass(undefined, 'depth', false).split(' ');

        expect(pressed).toContain('shadow-[var(--mielui-toolbar-pressed)]');
        expect(pressed).not.toContain('shadow-[var(--mielui-toolbar-raised)]');
        expect(raised).toContain('shadow-[var(--mielui-toolbar-raised)]');
    });
});
