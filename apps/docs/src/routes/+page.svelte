<script lang="ts">
    import BrandMark from '@mielui/svelte/brand-mark';
    import { CodeBlock } from '@mielui/svelte/components/code-block';
    import { builtInThemePresets } from '@mielui/svelte/themes/builtin-presets';
    import InlineText from '#lib/components/docs/inline-text.svelte';
    import ProductFigure from '#lib/components/home/product-figure.svelte';
    import RollingPhrase from '#lib/components/home/rolling-phrase.svelte';
    import { mesh } from '#lib/components/shell/look.js';
    import ThemeToggle from '#lib/components/shell/theme-toggle.svelte';
    import { components } from '#lib/components.js';
    import { GITHUB_URL } from '#lib/github.js';
    import { resolve } from '$app/paths';

    const title = 'Mielui · Svelte components you own';
    const description = `${components.length} Svelte 5 components. Restyle all of them from a handful of design tokens.`;
    const installCommand = 'pnpm add @mielui/svelte';

    const phrases = [
        'forms and fields.',
        'dialogs and menus.',
        'charts and data tables.',
        'chat and coding agents.',
        'your whole app.'
    ] as const;

    const intro = [
        "Most component kits ship as a package you can't open. When a dialog needs one more slot, you wrap it, override it, or fork it.",
        "Mielui gives you the source. Install the package, or copy one component into your project and edit it like code you wrote. It's plain Svelte 5 and Tailwind v4.",
        'Every component reads the same design tokens, so a new theme is one stylesheet.'
    ];

    const features = [
        {
            lead: 'Controls and forms.',
            detail: 'Buttons, fields, selects, date pickers, and sliders that keep native behavior and full keyboard support.'
        },
        {
            lead: 'Overlays.',
            detail: 'Dialogs, sheets, menus, popovers, and toasts that open from their trigger and close faster than they open.'
        },
        {
            lead: 'Data.',
            detail: 'Tables, charts, gauges, and heatmaps that take their colors from the same tokens as everything else.'
        },
        {
            lead: 'AI components.',
            detail: 'A composer, messages, tool calls, reasoning, and diffs. The screen above uses four of them.'
        },
        {
            lead: 'Named parts.',
            detail: 'Larger components are a Root and named parts, like `Card.Header`. Leave one out, move it, or restyle it.'
        },
        {
            lead: 'One stylesheet.',
            detail: 'Color, corners, type, and motion are tokens. Change them in `:root` and every component follows.'
        },
        {
            lead: 'Theme Studio.',
            detail: `Build a theme in the [Studio](${resolve('/studio')}) and copy the CSS, or start from one of ${builtInThemePresets.length} presets.`
        },
        {
            lead: 'Copy the source.',
            detail: '`pnpm dlx @mielui/svelte add card` puts the file in your project. There is nothing to eject from.'
        },
        {
            lead: 'Agent skill.',
            detail: 'The Mielui skill gives coding agents the current API, so the code they write compiles.'
        }
    ];

    const expectations = [
        'Mielui needs Svelte 5.56 or newer and Tailwind CSS v4. SvelteKit is optional.',
        `It's still 0.x, so an API can change in a minor release. The [changelog](${resolve('/docs/changelog')}) lists every change, with upgrade notes for coding agents.`
    ];

    const nextSteps = `Then follow the [installation guide](${resolve('/docs/installation')}) or [browse the components](${resolve('/docs/components')}).`;

    const footerLinks = [
        {
            href: resolve('/docs/introduction'),
            label: 'Docs',
            external: false
        },
        {
            href: resolve('/docs/changelog'),
            label: 'Changelog',
            external: false
        },
        {
            href: GITHUB_URL,
            label: 'GitHub',
            external: true
        }
    ];

    const column = 'mx-auto w-full max-w-[672px] px-4';
    const focusRing =
        'rounded-[var(--radius-sm)] focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none';
    const sectionLabel = 'm-0 font-normal text-foreground-muted';
</script>

<svelte:head>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
</svelte:head>

<div
    class="flex min-h-dvh flex-col bg-background text-[19px] leading-[1.4] font-[350] tracking-[-0.01em] text-foreground [--home-accent:oklch(from_var(--color-primary)_0.52_calc(c*1.8)_h)] dark:[--home-accent:oklch(from_var(--color-primary)_0.8_calc(c*1.5)_h)]"
>
    <a
        href="#home-content"
        class="sr-only z-50 rounded-[var(--radius-control)] bg-card text-sm text-foreground focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:px-4 focus:py-2 focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
    >
        Skip to content
    </a>

    <div class={column}>
        <nav aria-label="Site" class="flex items-center justify-center gap-4 pt-6">
            <a href={resolve('/')} aria-label="Mielui home" class="brand flex {focusRing}">
                <BrandMark size={26} />
            </a>
            <span aria-hidden="true" class="h-4 w-px bg-border"></span>
            <div class="flex items-center gap-2">
                <a
                    href={resolve('/docs/introduction')}
                    class="px-1 font-mono text-label leading-5 text-foreground-muted hover:text-foreground {focusRing}"
                >
                    Docs
                </a>
                <ThemeToggle />
            </div>
        </nav>
    </div>

    <main id="home-content" class="flex-1">
        <header class="{column} flex flex-col items-center pt-[14vh]">
            <h1
                class="m-0 text-title leading-[1.15] font-medium tracking-[-0.02em] text-foreground"
            >
                Composable Svelte&nbsp;5 components for
                <RollingPhrase {phrases} />
            </h1>
            <a
                href={resolve('/docs/installation')}
                class="press-soft mt-16 flex max-w-full items-center gap-4 rounded-[var(--radius-xl)] border border-border p-2.5 pe-[22px] text-header leading-6 hover:bg-[var(--color-wash)] focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
            >
                <span
                    aria-hidden="true"
                    class="grain grid size-11 shrink-0 place-items-center rounded-[var(--radius-sm)] text-white"
                    style:background={mesh.brand}
                >
                    <BrandMark size={26} class="[--color-foreground:white]" />
                </span>
                <span class="flex min-w-0 flex-col gap-x-8 sm:flex-row">
                    <span>{components.length} components, free and MIT licensed.</span>
                    <span class="text-[var(--home-accent)]">
                        Get started <span aria-hidden="true">→</span>
                    </span>
                </span>
            </a>
        </header>

        <div class="mt-14 sm:mt-[88px]">
            <ProductFigure />
        </div>

        <div class="{column} mt-24 flex flex-col gap-20">
            <section aria-label="Why Mielui" class="flex flex-col gap-[18px]">
                {#each intro as paragraph (paragraph)}
                    <p class="m-0">{paragraph}</p>
                {/each}
            </section>

            <section aria-labelledby="home-inside" class="flex flex-col gap-[18px]">
                <h2 id="home-inside" class={sectionLabel}>What's inside</h2>
                <ol
                    class="m-0 flex list-none flex-col gap-3.5 p-0 [&_code]:text-[0.8em] [&_code]:text-foreground-muted [&_code]:shadow-[inset_0_0_0_1px_var(--color-border)]"
                >
                    {#each features as feature, index (feature.lead)}
                        <li class="flex gap-[18px]">
                            <span
                                aria-hidden="true"
                                class="w-[18px] shrink-0 text-foreground-muted tabular-nums"
                            >
                                {index + 1}
                            </span>
                            <p class="m-0 min-w-0 text-foreground-muted">
                                <span class="text-foreground">{feature.lead}</span>
                                <InlineText text={feature.detail} />
                            </p>
                        </li>
                    {/each}
                </ol>
            </section>

            <section aria-labelledby="home-expect" class="flex flex-col gap-[18px]">
                <h2 id="home-expect" class={sectionLabel}>Before you start</h2>
                {#each expectations as paragraph (paragraph)}
                    <p class="m-0"><InlineText text={paragraph} /></p>
                {/each}
            </section>

            <section aria-labelledby="home-install" class="flex flex-col gap-[18px]">
                <h2 id="home-install" class={sectionLabel}>Add it to your project</h2>
                <CodeBlock code={installCommand} lang="sh" copy="overlay" />
                <p class="m-0 text-foreground-muted"><InlineText text={nextSteps} /></p>
            </section>
        </div>
    </main>

    <footer
        class="{column} mt-[100px] flex flex-wrap items-center justify-between gap-x-[18px] gap-y-3 pb-11 font-mono text-xs leading-4 tracking-[0.03em] text-foreground-muted"
    >
        <span>
            MIT licensed. Made by
            <a
                href="https://miel.my"
                target="_blank"
                rel="noreferrer"
                class="hover:text-foreground {focusRing}"
            >
                mielsense
            </a>
        </span>
        <nav aria-label="Elsewhere" class="flex items-center gap-[18px]">
            {#each footerLinks as link (link.href)}
                <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noreferrer' : undefined}
                    class="hover:text-foreground {focusRing}"
                >
                    {link.label}
                </a>
            {/each}
        </nav>
    </footer>
</div>
