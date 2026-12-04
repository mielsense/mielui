import { changelogLlmVersions, changelogVersions } from '#lib/changelog.js';
import { catalogPages, components, componentTypeHref } from '#lib/components.js';
import { componentGuidePages } from '#lib/docs-pages.js';

export const htmlDocPaths = [
    '/',
    '/docs/introduction',
    '/docs/installation',
    '/docs/theming',
    '/docs/migration',
    '/docs/agent-skill',
    '/docs/attachments',
    '/docs/attachments/morph',
    '/docs/attachments/shimmer',
    '/docs/attachments/number-shuffle',
    '/docs/changelog',
    '/docs/components',
    '/studio',
    ...catalogPages.map((group) => componentTypeHref(group.id)),
    ...componentGuidePages.map((guide) => guide.href),
    ...components.map((component) => `/docs/components/${component}`)
];

export const llmDocPaths = [
    '/llms.txt',
    '/llms-full.txt',
    ...componentGuidePages.map((guide) => `${guide.href}.md`),
    '/docs/agent-skill.md',
    '/docs/attachments.md',
    '/docs/attachments/morph.md',
    '/docs/attachments/shimmer.md',
    '/docs/attachments/number-shuffle.md',
    '/docs/introduction.md',
    '/docs/installation.md',
    '/docs/theming.md',
    '/docs/migration.md',
    '/docs/changelog.md',
    '/docs/components.md',
    ...catalogPages.map((group) => `${componentTypeHref(group.id)}.md`),
    '/docs/brand-mark.md',
    '/docs/skill.md',
    '/docs/design-skill.md',
    '/docs/component-selection.md',
    '/docs/design-language.md',
    ...changelogVersions.map((version) => `/changelog/${version}.md`),
    ...changelogLlmVersions.map((version) => `/changelog/${version}/llm.md`),
    ...components.map((component) => `/docs/components/${component}.md`)
];

export function sitemapPaths(): string[] {
    return [...htmlDocPaths, ...llmDocPaths];
}
