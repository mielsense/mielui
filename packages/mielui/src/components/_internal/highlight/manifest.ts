import type { Manifest } from '@mielui/svelte/_manifest/types';

/**
 * Shared highlight.js grammars -- internal. Used by the code-block and
 * file-diff highlighters so snippets and diff rows highlight identically:
 * a Svelte template grammar plus an enhanced Python grammar (function-call
 * titles and operators on top of stock highlight.js).
 *
 * Internal visibility -- the CLI installs this as a transitive dependency
 * only. Consumers reach it through code-block or file-diff.
 *
 * Version history:
 *   1.0.0 -- initial release. Svelte grammar extracted from the code-block
 *           highlighter so file-diff rows highlight Svelte with the same
 *           grammar; Python wrapper adds call titles and operators.
 *   1.1.0 -- the web set (JavaScript, TypeScript, Svelte, HTML, CSS, JSON,
 *           bash) registers up front. The other 31 languages load on first
 *           use in the browser. The server starts loading them as soon as the
 *           highlighter loads.
 */
export const manifest: Manifest = {
    name: '_internal/highlight',
    version: '1.1.0',
    visibility: 'internal',
    description:
        'Shared syntax highlighting, language registration, and escaping for code blocks and file diffs; not directly installable.',
    files: [
        'components/_internal/highlight/highlight.ts',
        'components/_internal/highlight/extra-languages.ts',
        'components/_internal/highlight/lazy-languages.svelte.ts',
        'components/_internal/highlight/svelte.ts',
        'components/_internal/highlight/python.ts',
        'components/_internal/highlight/index.ts',
        'components/_internal/highlight/manifest.ts'
    ],
    components: [],
    shared: [],
    peerDependencies: {
        'highlight.js': '^11.0.0'
    }
};
