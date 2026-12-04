import { componentGuide, componentOwner } from '#lib/docs-pages.js';
import { hydration } from '#lib/hydration.js';
import type { ReferencePart } from '#lib/server/api-reference.js';
import { browser } from '$app/env';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = async ({ url, fetch }) => {
    const owner = componentOwner(url.pathname);
    const guide = componentGuide(url.pathname);
    const none: ReferencePart[] = [];
    if (!owner || guide) {
        return {
            owner,
            reference: none
        };
    }

    const reference = fetch(`/api/reference/${owner}.json`)
        .then((response) => {
            return response.ok ? (response.json() as Promise<ReferencePart[]>) : none;
        })
        .catch(() => {
            return none;
        });

    return {
        owner,
        reference: browser && hydration.done ? reference : await reference
    };
};
