<script lang="ts">
    import { CodeBlock } from '@mielui/svelte/components/code-block';
    import * as Tooltip from '@mielui/svelte/components/tooltip';
    import * as Typography from '@mielui/svelte/components/typography';
    import { ComponentPreview, InstallCommand, Playground } from '#lib/components/docs/index.js';
    import InlineText from '#lib/components/docs/inline-text.svelte';
    import PageIntro from '#lib/components/docs/page-intro.svelte';
    import Bottom from './examples/bottom.svelte';
    import BottomSrc from './examples/bottom.svelte?raw';
    import Glass from './examples/glass.svelte';
    import GlassSrc from './examples/glass.svelte?raw';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import Rich from './examples/rich.svelte';
    import RichSrc from './examples/rich.svelte?raw';
    import Right from './examples/right.svelte';
    import RightSrc from './examples/right.svelte?raw';
    import Top from './examples/top.svelte';
    import TopSrc from './examples/top.svelte?raw';
    import { code as playgroundCode, controls as playgroundControls } from './playground';

    const usageCode = `<script lang="ts">
    import * as Tooltip from '@mielui/svelte/components/tooltip';
</${'script'}>

<Tooltip.Root>
    <Tooltip.Trigger variant="outline">Info</Tooltip.Trigger>
    <Tooltip.Content>Helpful text here</Tooltip.Content>
</Tooltip.Root>`;

    const renderCode = `<DropdownMenu.Root>
    <Tooltip.Root>
        <Tooltip.Trigger>
            {#snippet render({ props })}
                <DropdownMenu.Trigger {...props} variant="ghost" size="icon" aria-label="More">
                    <HugeiconsIcon icon={MoreHorizontal} size={16} />
                </DropdownMenu.Trigger>
            {/snippet}
        </Tooltip.Trigger>
        <Tooltip.Content>More actions</Tooltip.Content>
    </Tooltip.Root>
    <DropdownMenu.Content>
        <DropdownMenu.Item>Rename</DropdownMenu.Item>
    </DropdownMenu.Content>
</DropdownMenu.Root>`;
</script>

<svelte:head>
    <title>Mielui · Tooltip</title>
    <meta name="description" content="Brief explanatory text on hover or focus." />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <PageIntro title="Tooltip">A short hint shown on hover or keyboard focus.</PageIntro>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <Playground controls={playgroundControls} code={playgroundCode}>
            {#snippet children(values)}
                <Tooltip.Root placement={values.placement}>
                    <Tooltip.Trigger variant="outline" showOnClick={values.showOnClick}>
                        Sync status
                    </Tooltip.Trigger>
                    {#if values.rich}
                        <Tooltip.Content rich surface={values.glass ? 'glass' : undefined}>
                            <span class="flex items-center gap-2">
                                <span
                                    aria-hidden="true"
                                    class="size-1.5 rounded-full bg-success"
                                ></span>
                                {values.label}
                            </span>
                        </Tooltip.Content>
                    {:else}
                        <Tooltip.Content surface={values.glass ? 'glass' : undefined}>
                            {values.label}
                        </Tooltip.Content>
                    {/if}
                </Tooltip.Root>
            {/snippet}
        </Playground>
    </section>

    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command="pnpm dlx @mielui/svelte add tooltip" />
    </section>

    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text variant="supporting">
            <InlineText
                text={'Trigger is the button the hint belongs to: it takes the Button props, such as `variant`, `size` and `onclick`, and Content holds the hint. The hint opens when the pointer rests or the keyboard focuses, and Escape closes it. Root adds no element.'}
            />
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            <InlineText
                text={'`placement` on Root picks the side, `top` by default, and the bubble flips when it would leave the viewport. `delay` and `closeDelay` are in milliseconds, 500 and 100 by default. `delay` is how long the pointer rests on the trigger: keyboard focus opens the tooltip at once, while a click that focuses the trigger still waits. Moving to another trigger while a tooltip is open skips the delay. Set `showOnClick` on Trigger to also open and close the tooltip on click, for touch screens or to confirm a copy.'}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={'To put a tooltip on another trigger, such as `DropdownMenu.Trigger` or `Popover.Trigger`, pass a `render` snippet to Trigger and spread its `props` on that trigger. The button then opens its menu and shows its hint.'}
            />
        </Typography.Text>
        <CodeBlock code={renderCode} lang="svelte" copy="overlay" />
    </section>

    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="toolbar-shortcuts" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Toolbar shortcuts</Typography.H3>
            <Typography.Text variant="supporting">
                Each icon button names its tool and shows the keyboard shortcut beside it.
            </Typography.Text>
            <ComponentPreview code={HeroSrc}>
                <Hero />
            </ComponentPreview>
        </div>

        <div id="top" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Top placement</Typography.H3>
            <ComponentPreview code={TopSrc}>
                <Top />
            </ComponentPreview>
        </div>

        <div id="right" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Right placement</Typography.H3>
            <ComponentPreview code={RightSrc}>
                <Right />
            </ComponentPreview>
        </div>

        <div id="bottom" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Bottom placement</Typography.H3>
            <ComponentPreview code={BottomSrc}>
                <Bottom />
            </ComponentPreview>
        </div>

        <div id="rich-content" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Rich content and Provider</Typography.H3>
            <Typography.Text variant="supporting">
                <InlineText
                    text={'Content shows plain text by default. Set `rich` to keep formatting and SVG icons. A tooltip cannot take focus, so use Popover for links and buttons. Each Root opens its own tooltip, and moving to a neighbour while one is open opens it at once. Wrap a region in `Tooltip.Provider` to share one bubble that moves between its triggers and rolls a changed one-word label in place. Inside a Provider, its `delay` and `closeDelay` apply instead of each Root\'s, and the bubble describes only the trigger that opened it, so give icon-only triggers an `aria-label`. A Trigger with `showOnClick` keeps its own tooltip.'}
                />
            </Typography.Text>
            <ComponentPreview code={RichSrc}>
                <Rich />
            </ComponentPreview>
        </div>

        <div id="glass" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Glass surface</Typography.H3>
            <Typography.Text variant="supporting">
                <InlineText
                    text={'`surface="glass"` on Content gives the bubble a translucent, blurred background. Leave `surface` out to follow the theme, or set `surface="solid"` to override it. Glass falls back to an opaque surface when backdrop filters are unavailable or reduced transparency is on.'}
                />
            </Typography.Text>
            <ComponentPreview code={GlassSrc}>
                <Glass />
            </ComponentPreview>
        </div>
    </section>
</div>
