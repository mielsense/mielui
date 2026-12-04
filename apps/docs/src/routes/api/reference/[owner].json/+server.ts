import { error } from '@sveltejs/kit';
import { componentReference, referenceOwners } from '#lib/server/api-reference.js';
import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
    return referenceOwners.map((owner) => ({ owner }));
};

export const GET: RequestHandler = ({ params }) => {
    if (!referenceOwners.includes(params.owner)) {
        error(404, 'Component not found');
    }

    return Response.json(componentReference(params.owner));
};
