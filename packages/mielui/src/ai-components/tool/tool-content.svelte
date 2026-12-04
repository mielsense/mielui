<script lang="ts">
    import { themedSlide } from '@mielui/svelte/transition';
    import { cn } from '@mielui/svelte/utils';
    import { connectDisclosureContent } from '../../components/_internal/disclosure';
    import type { ToolContentProps } from '.';
    import { getToolContext } from './context';

    let {
        class: className,
        children,
        onintrostart,
        onintroend,
        onoutrostart,
        onoutroend,
        ...rest
    }: ToolContentProps = $props();
    const tool = getToolContext();
    const transitions = connectDisclosureContent({
        disclosure: tool,
        get onintrostart() {
            return onintrostart;
        },
        get onintroend() {
            return onintroend;
        },
        get onoutrostart() {
            return onoutrostart;
        },
        get onoutroend() {
            return onoutroend;
        }
    });
</script>

{#if tool.open}
    <div
        {...rest}
        id={`tool-${tool.id}`}
        data-ui="tool-content"
        inert={!tool.open}
        aria-hidden={!tool.open}
        transition:themedSlide={{ durationVar: '--motion-duration-panel', fallback: 220 }}
        onintrostart={transitions.onintrostart}
        onintroend={transitions.onintroend}
        onoutrostart={transitions.onoutrostart}
        onoutroend={transitions.onoutroend}
        class={cn(
            className,
            'mt-1 flex flex-col gap-1.5 pb-1',
            tool.variant === 'quiet'
                ? 'ps-[calc(var(--spacing)*5)]'
                : 'ps-[calc(var(--spacing)*7)] pe-2'
        )}
    >
        {@render children?.()}
    </div>
{/if}
