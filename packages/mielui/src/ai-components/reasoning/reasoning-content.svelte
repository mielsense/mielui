<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import {
        connectDisclosureContent,
        disclosureSlide
    } from '../../components/_internal/disclosure';
    import type { ReasoningContentProps } from '.';
    import { getReasoningContext } from './context';

    let {
        class: className,
        children,
        onintrostart,
        onintroend,
        onoutrostart,
        onoutroend,
        ...rest
    }: ReasoningContentProps = $props();
    const reasoning = getReasoningContext();
    const transitions = connectDisclosureContent({
        disclosure: reasoning,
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

{#if reasoning.open}
    <div
        {...rest}
        id={`reasoning-${reasoning.id}`}
        data-ui="reasoning-content"
        inert={!reasoning.open}
        aria-hidden={!reasoning.open}
        transition:disclosureSlide
        onintrostart={transitions.onintrostart}
        onintroend={transitions.onintroend}
        onoutrostart={transitions.onoutrostart}
        onoutroend={transitions.onoutroend}
        class={cn(
            className,
            'mt-1 overflow-hidden border-s-[length:var(--border-size)] border-border ps-3 [font-size:var(--font-size-body)] leading-relaxed text-foreground-muted'
        )}
    >
        {@render children?.()}
    </div>
{/if}
