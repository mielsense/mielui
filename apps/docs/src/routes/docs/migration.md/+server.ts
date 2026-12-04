import { markdownResponse } from '#lib/markdown-response.js';
import { migrationMarkdown } from '#lib/migration.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => markdownResponse(migrationMarkdown());
