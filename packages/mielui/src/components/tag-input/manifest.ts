import type { Manifest } from '@mielui/svelte/_manifest/types';

/**
 * TagInput.
 *
 * 1.0.0 -- initial. Compound field for tokenized string entry: Root owns
 *        tags + draft state, List renders the tokens, Tag renders one token
 *        with its remove control, Input handles entry, delimiters, paste
 *        splitting, and Backspace removal.
 * 1.1.1 -- splitting pasted text moves into `split-tags.ts`; behavior is
 *        unchanged.
 */
export const manifest: Manifest = {
    name: 'tag-input',
    version: '1.1.1',
    visibility: 'public',
    description:
        'Tokenized tag entry field with keyboard, paste, and validation support. Compound: Root / List / Tag / Input.',
    files: [
        'components/tag-input/tag-input.svelte',
        'components/tag-input/tag-input-list.svelte',
        'components/tag-input/tag-input-tag.svelte',
        'components/tag-input/tag-input-input.svelte',
        'components/tag-input/context.ts',
        'components/tag-input/controller.svelte.ts',
        'components/tag-input/split-tags.ts',
        'components/tag-input/index.ts',
        'components/tag-input/manifest.ts'
    ],
    components: ['_internal/utils', 'button', 'badge'],
    shared: [
        'components/_internal/button-attributes',
        'components/_internal/field-metadata',
        'hugeicons-icon',
        'utils.cn',
        'utils.createContext'
    ],
    peerDependencies: {
        '@hugeicons/core-free-icons': '^4.3.0',
        cnfast: '^0.0.8',
        svelte: '^5.56.0'
    }
};
