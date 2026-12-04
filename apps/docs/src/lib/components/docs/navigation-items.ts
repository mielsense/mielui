import {
    Mortarboard01Icon as Agent,
    BookOpen01Icon as Book,
    PaintBrush01Icon as Brush,
    Clock01Icon as Clock,
    Download04Icon as Download,
    GridViewIcon as Grid,
    PackageMovingIcon as Move,
    PaintBoardIcon as Palette,
    SwatchIcon as Swatch
} from '@hugeicons/core-free-icons';
import { groupLook, startLook } from '#lib/components/shell/look.js';
import {
    componentTypeHref,
    componentTypes,
    entryHref,
    navigationGroups,
    sanitizeComponent
} from '#lib/components.js';
import { componentGuidePages } from '#lib/docs-pages.js';
import { resolve } from '$app/paths';

/** Site pages, plain rows with icons at the top of the docs sidebar. */
export const siteLinks = [
    { label: 'Components', href: resolve('/docs/components'), icon: Grid },
    { label: 'Theme Studio', href: resolve('/studio'), icon: Palette },
    { label: 'Themes', href: resolve('/themes'), icon: Swatch },
    { label: 'Changelog', href: resolve('/docs/changelog'), icon: Clock }
];

/** The guides, a group whose rows carry icons. */
export const guideGroup = {
    look: startLook,
    items: [
        { label: 'Introduction', href: resolve('/docs/introduction'), icon: Book },
        { label: 'Installation', href: resolve('/docs/installation'), icon: Download },
        { label: 'Theming', href: resolve('/docs/theming'), icon: Brush },
        { label: 'Migrating to 0.5', href: resolve('/docs/migration'), icon: Move },
        { label: 'Agent skill', href: resolve('/docs/agent-skill'), icon: Agent }
    ]
};

/** Component and block sections, each with its pages and nested guides. */
export const sections = [
    ...componentTypes.map((type) => ({
        id: type.id,
        label: type.heading,
        href: componentTypeHref(type.id),
        look: groupLook(type.id, type.heading, componentTypeHref(type.id)),
        items: type.items.map((component) => ({
            href: `/docs/components/${component}`,
            label: sanitizeComponent(component),
            nested: false
        }))
    })),
    ...navigationGroups
        .filter((group) => group.id !== 'components' && group.items.length > 0)
        .map((group) => ({
            id: group.id,
            label: group.heading,
            href: group.id === 'attachments' ? '/docs/attachments' : componentTypeHref(group.id),
            look: groupLook(
                group.id,
                group.heading,
                group.id === 'attachments' ? '/docs/attachments' : componentTypeHref(group.id)
            ),
            items: group.items.flatMap((component) => [
                {
                    href: entryHref(group.id, component),
                    label: sanitizeComponent(component),
                    nested: false
                },
                ...componentGuidePages
                    .filter((guide) => guide.component === component)
                    .map((guide) => ({
                        href: guide.href,
                        label: guide.title,
                        nested: true
                    }))
            ])
        }))
];

/** The sidebar pill's box: the current row's `data-nav-pill` part, unscaled by a press. */
export function measurePill(container: HTMLElement) {
    const current = container.querySelector<HTMLElement>('[data-nav-row][aria-current="page"]');

    if (!current) {
        return undefined;
    }

    const pill = current.querySelector<HTMLElement>('[data-nav-pill]') ?? current;
    const bounds = container.getBoundingClientRect();
    const box = pill.getBoundingClientRect();

    const width = pill.offsetWidth;
    const height = pill.offsetHeight;

    return {
        top: box.top + box.height / 2 - height / 2 - bounds.top,
        left: box.left + box.width / 2 - width / 2 - bounds.left,
        width,
        height
    };
}

/** The nearest ancestor that scrolls vertically. */
export function scrollParent(element: HTMLElement) {
    for (let parent = element.parentElement; parent; parent = parent.parentElement) {
        if (parent.scrollHeight > parent.clientHeight + 1) {
            const overflow = getComputedStyle(parent).overflowY;
            if (overflow === 'auto' || overflow === 'scroll') {
                return parent;
            }
        }
    }
    return undefined;
}
