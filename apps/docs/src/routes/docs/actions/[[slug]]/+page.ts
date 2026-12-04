import { redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

/** Actions became attachments in 0.5. */
export const load: PageLoad = ({ params }) => {
    const target = params.slug ? `/docs/attachments/${params.slug}` : '/docs/attachments';

    redirect(301, target);
};
