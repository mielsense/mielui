import { markdownResponse } from '#lib/markdown-response.js';
import example from '../number-shuffle/example.svelte?raw';
import formatted from '../number-shuffle/formatted.svelte?raw';

export const prerender = true;
export function GET() {
    return markdownResponse(
        [
            '# Number shuffle',
            'Roll digits as a numeric value changes.',
            '## Usage',
            'Import numberShuffle from @mielui/svelte/attachments/number-shuffle. Add {@attach numberShuffle({ value })} to a text-only element. Render the final formatted value as normal text for server rendering and accessibility. Keep icons and markup outside the animated element.',
            '```svelte',
            example,
            '```',
            '## Formatted values',
            '```svelte',
            formatted,
            '```',
            '## API reference',
            '| Option | Type | Default |',
            '| --- | --- | --- |',
            '| value | number | Required |',
            '| format | (value: number) => string | String |',
            '| duration | number | Twice the theme panel duration, fallback 480ms |',
            'The attachment rolls from zero on mount. A new options object re-attaches it, and it rolls from the value the element showed last, including partway through a roll. Reduced motion, disabled theme motion, and duration zero show the final value immediately. Visual digits are hidden from assistive technology. Removing the element cleans up animation and restores its styles.'
        ].join('\n\n')
    );
}
