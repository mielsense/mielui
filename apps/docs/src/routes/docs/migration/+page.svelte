<script lang="ts">
    import { CodeBlock } from '@mielui/svelte/components/code-block';
    import * as Typography from '@mielui/svelte/components/typography';
    import InlineText from '#lib/components/docs/inline-text.svelte';
    import PageIntro from '#lib/components/docs/page-intro.svelte';
    import Rows from '#lib/components/docs/rows.svelte';
    import { migrationSections, migrationSummary, migrationTitle } from '#lib/migration.js';
</script>

<svelte:head>
    <title>Mielui · {migrationTitle}</title>
    <meta name="description" content={migrationSummary} />
</svelte:head>

<div data-docs-page class="flex flex-col gap-16">
    <PageIntro title={migrationTitle}>{migrationSummary}</PageIntro>

    {#each migrationSections as section (section.id)}
        <section id={section.id} class="scroll-mt-20 flex flex-col gap-4">
            <Typography.H2 class="docs-section-heading">{section.title}</Typography.H2>
            {#each section.blocks as block, index (index)}
                {#if block.kind === 'text'}
                    <Typography.Text variant="body" class="m-0">
                        <InlineText text={block.text} />
                    </Typography.Text>
                {:else if block.kind === 'code'}
                    <CodeBlock code={block.code} lang={block.lang} copy="overlay" />
                {:else}
                    <Rows items={block.items} label={block.label} />
                {/if}
            {/each}
        </section>
    {/each}
</div>
