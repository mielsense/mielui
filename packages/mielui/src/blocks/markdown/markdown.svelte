<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { marked } from 'marked';
    import Caret from '../../components/_internal/caret.svelte';
    import type { MarkdownProps } from '.';
    import type { MarkdownToken } from './_types';
    import { setMarkdownLabels } from './context';
    import TokenRenderer from './markdown-token.svelte';

    let { content, streaming = false, labels, class: className, ...rest }: MarkdownProps = $props();
    setMarkdownLabels(() => labels);

    const tokens = $derived(
        marked.lexer(content, { gfm: true, breaks: false }) as unknown as MarkdownToken[]
    );
</script>

<div
    {...rest}
    data-ui="markdown"
    data-state={streaming ? 'streaming' : 'complete'}
    aria-busy={streaming}
    class={cn(
        className,
        'min-w-0 w-full select-text [font-size:var(--font-size-body)] leading-relaxed [font-weight:var(--font-weight-body)] [letter-spacing:var(--tracking-body)] text-foreground [overflow-wrap:break-word] [&>*:first-child]:mt-0 [&>*:last-child]:mb-0'
    )}
>
    <TokenRenderer {tokens} />
    {#if streaming}
        <Caret
            class="ms-0.5 inline-block h-4 w-px -translate-y-px bg-foreground-muted align-middle"
        />
    {/if}
</div>
