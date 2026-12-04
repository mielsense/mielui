<script lang="ts">
    import * as Typography from '@mielui/svelte/components/typography';
    import InlineText from '#lib/components/docs/inline-text.svelte';
    import PageIntro from '#lib/components/docs/page-intro.svelte';
    import Rows from '#lib/components/docs/rows.svelte';
    import { resolve } from '$app/paths';

    const attachments = [
        {
            label: 'Morph',
            href: resolve('/docs/attachments/morph'),
            value: 'Animate SVG geometry and text when a displayed value changes.'
        },
        {
            label: 'Number shuffle',
            href: resolve('/docs/attachments/number-shuffle'),
            value: 'Roll digits when a count, total, or percentage changes.'
        },
        {
            label: 'Shimmer',
            href: resolve('/docs/attachments/shimmer'),
            value: 'Sweep a loading highlight across text or a placeholder.'
        }
    ];
</script>

<svelte:head>
    <title>Mielui · Attachments</title>
    <meta
        name="description"
        content="Svelte attachments that add motion to existing elements without replacing them."
    />
</svelte:head>

<div data-docs-page class="flex flex-col gap-16">
    <PageIntro title="Attachments"
        >Add animation to existing elements with Svelte attachments.</PageIntro
    >

    <section id="available-attachments" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Available attachments</Typography.H2>
        <Typography.Text variant="body" class="m-0">
            <InlineText
                text={"Each one is a Svelte attachment for an element you already render, added with `{@attach}`. They respect reduced motion and the theme's motion settings, and they clean up when the element unmounts."}
            />
        </Typography.Text>
        <Rows items={attachments} label="Available attachments" />
    </section>
</div>
