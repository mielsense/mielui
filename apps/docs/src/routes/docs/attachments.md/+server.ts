import { markdownResponse } from '#lib/markdown-response.js';

export const prerender = true;
export function GET() {
    return markdownResponse(
        '# Attachments\n\nSvelte attachments, added with `{@attach}`, that animate an element you already render.\n\n- [Morph](/docs/attachments/morph.md): animate SVG geometry and text changes.\n- [Number shuffle](/docs/attachments/number-shuffle.md): roll digits when a value changes.\n- [Shimmer](/docs/attachments/shimmer.md): animate a loading highlight.\n'
    );
}
