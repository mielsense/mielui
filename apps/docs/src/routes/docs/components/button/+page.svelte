<script lang="ts">
    import { ArrowRight02Icon as ArrowRight, Add01Icon as Plus } from '@hugeicons/core-free-icons';
    import { Button } from '@mielui/svelte/components/button';
    import { CodeBlock } from '@mielui/svelte/components/code-block';
    import * as Typography from '@mielui/svelte/components/typography';
    import HugeiconsIcon from '@mielui/svelte/hugeicons-icon';
    import { ComponentPreview, InstallCommand, Playground } from '#lib/components/docs/index.js';
    import InlineText from '#lib/components/docs/inline-text.svelte';
    import PageIntro from '#lib/components/docs/page-intro.svelte';
    import AsLink from './examples/as-link.svelte';
    import AsLinkSrc from './examples/as-link.svelte?raw';
    import Disabled from './examples/disabled.svelte';
    import DisabledSrc from './examples/disabled.svelte?raw';
    import IconGroup from './examples/icon-group.svelte';
    import IconGroupSrc from './examples/icon-group.svelte?raw';
    import LeadingIcon from './examples/leading-icon.svelte';
    import LeadingIconSrc from './examples/leading-icon.svelte?raw';
    import Loading from './examples/loading.svelte';
    import LoadingSrc from './examples/loading.svelte?raw';
    import Sizes from './examples/sizes.svelte';
    import SizesSrc from './examples/sizes.svelte?raw';
    import TrailingIcon from './examples/trailing-icon.svelte';
    import TrailingIconSrc from './examples/trailing-icon.svelte?raw';
    import VariantGlow from './examples/variant-glow.svelte';
    import VariantGlowSrc from './examples/variant-glow.svelte?raw';
    import Variants from './examples/variants.svelte';
    import VariantsSrc from './examples/variants.svelte?raw';
    import { code as playgroundCode, controls as playgroundControls } from './playground';

    const usage = `<script lang="ts">
    import { Button, type ButtonStatus } from '@mielui/svelte/components/button';

    let status = $state<ButtonStatus>('idle');
</${'script'}>

<Button {status} labels={{ loading: 'Publishing…', success: 'Published' }}>
  Publish
</Button>`;
</script>

<svelte:head>
    <title>Mielui · Button</title>
    <meta
        name="description"
        content="Displays an action or link with stable loading, success, and error states."
    />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <PageIntro title="Button">
        A clickable action in several variants and sizes. Pick a variant for what the action means.
    </PageIntro>
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <Playground controls={playgroundControls} code={playgroundCode}>
            {#snippet children(values)}
                {const iconOnly = $derived(values.size === 'icon')}
                {const button = $derived({
                    variant: values.variant,
                    size: values.size,
                    status: values.status === 'idle' ? undefined : values.status,
                    disabled: values.disabled,
                    'aria-label': iconOnly ? values.label || undefined : undefined
                })}
                {#snippet face()}
                    {#if iconOnly || values.leadingIcon}
                        <HugeiconsIcon icon={Plus} size={14} />
                    {/if}
                    {#if !iconOnly}
                        {values.label}
                    {/if}
                    {#if !iconOnly && values.trailingIcon}
                        <HugeiconsIcon icon={ArrowRight} size={14} />
                    {/if}
                {/snippet}
                {#if values.link}
                    <Button {...button} href="/docs/installation"> {@render face()} </Button>
                {:else}
                    <Button {...button}> {@render face()} </Button>
                {/if}
            {/snippet}
        </Playground>
    </section>
    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command="pnpm dlx @mielui/svelte add button" />
    </section>
    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text variant="supporting">
            Set{' '}
            <Typography.InlineCode>href</Typography.InlineCode>
            to render a link, including an empty href. Without it, Button renders a native button.
        </Typography.Text>
        <Typography.Text variant="supporting">
            Disabled links have no navigation destination and are skipped by Tab.
            <Typography.InlineCode>aria-disabled</Typography.InlineCode>
            also blocks activation. Loading controls remain focusable but cannot activate.
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"Use `status` for loading, success, and error feedback. Changing status keeps the button width stable. `labels` sets the text for each state. Every key of `ButtonLabels` is optional; omitted keys keep `Loading…`, `Done`, and `Try again`."}
            />
        </Typography.Text>
        <CodeBlock code={usage} lang="svelte" copy="overlay" />
    </section>
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>
        <div id="variants" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Variants</Typography.H3>
            <Typography.Text variant="supporting">
                <InlineText
                    text={"Every button takes the theme's control radius. `primary`, `secondary`, and `destructive` are flat fills: one solid color held by a hairline ring, with no gradient or drop shadow. Hover shifts the fill toward the ink at once and press shifts it further. A theme with an edge highlight above 0 lights them. `outline` is a flat hairline on the field color, `ghost` shows a wash on hover, and `quiet` is text alone. `panel` is a hairline on the card fill, so a whole card can be the control. Use one primary action per view."}
                />
            </Typography.Text>
            <ComponentPreview code={VariantsSrc}><Variants /></ComponentPreview>
        </div>
        <div id="glow" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Glow</Typography.H3>
            <Typography.Text variant="supporting">
                <InlineText
                    text={"`variant=\"glow\"` is the lit material, for a page's one headline button: a gradient of the button's own color under faint white light, with every edge drawn by an inner rim. It stays lit when the theme is flat. It is filled with a light tint of the primary color under dark text. Set `--mielui-glow-color` to change the fill and a text color class to match it. `--mielui-glow-light` scales the white light from 0 to 1 and starts at 1: lower it on dark fills so the light stays soft. `--mielui-glow-ring` replaces the outer edge, which is a darker tint of the fill by default. The same three properties work on any filled variant."}
                />
            </Typography.Text>
            <ComponentPreview code={VariantGlowSrc}><VariantGlow /></ComponentPreview>
        </div>
        <div id="sizes" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Sizes</Typography.H3>
            <ComponentPreview code={SizesSrc}>
                <Sizes />
            </ComponentPreview>
        </div>
        <div id="disabled" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Disabled</Typography.H3>
            <ComponentPreview code={DisabledSrc}>
                <Disabled />
            </ComponentPreview>
        </div>
        <div id="leading-icon" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Leading icon</Typography.H3>
            <ComponentPreview code={LeadingIconSrc}>
                <LeadingIcon />
            </ComponentPreview>
        </div>
        <div id="trailing-icon" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Trailing icon</Typography.H3>
            <ComponentPreview code={TrailingIconSrc}>
                <TrailingIcon />
            </ComponentPreview>
        </div>
        <div id="loading" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">
                Loading, success, and retry
            </Typography.H3>
            <ComponentPreview code={LoadingSrc}>
                <Loading />
            </ComponentPreview>
        </div>
        <div id="as-link" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">As link</Typography.H3>
            <ComponentPreview code={AsLinkSrc}>
                <AsLink />
            </ComponentPreview>
        </div>
        <div id="icon-group" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Icon group</Typography.H3>
            <ComponentPreview code={IconGroupSrc}>
                <IconGroup />
            </ComponentPreview>
        </div>
    </section>
    <section id="element-and-handlers" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Element, handlers and unstyled</Typography.H2>
        <Typography.Text variant="supporting">
            <InlineText
                text={"Button renders its `children`. Bind `element` to reach the DOM node, a button or a link depending on `href`. `onclick` and `onkeydown` receive the event with `currentTarget` typed as the rendered button or link, and `onkeydown` runs on key down before the button handles the key itself. Loading and disabled buttons do not call `onclick`."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"`unstyled` drops the variant and size classes so `class` alone styles the button. The behavior stays: loading, disabled and link handling all still work. Menus use it for rows that have their own look."}
            />
        </Typography.Text>
    </section>
</div>
