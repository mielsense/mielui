<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { HoverCardTrigger } from '@ui-sdk/svelte/hover-card';
    import { on } from 'svelte/events';
    import type { HoverCardTriggerProps } from '.';
    import { getHoverCardContext } from './context';

    let { class: className, children, href, ...rest }: HoverCardTriggerProps = $props();
    const hoverCard = getHoverCardContext();

    function toggleOnClick(node: HTMLElement) {
        return on(node, 'click', () => {
            hoverCard.open = !hoverCard.open;
        });
    }
</script>

<HoverCardTrigger {...rest} {href}>
    {#snippet render({ props })}
        {#if href}
            <a
                {...props}
                class={cn(
                    className,
                    'rounded-[var(--radius-sm)] underline decoration-foreground-muted underline-offset-2 hover:decoration-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none'
                )}
            >
                {@render children?.()}
            </a>
        {:else}
            <button
                {...props}
                type="button"
                {@attach toggleOnClick}
                class={cn(
                    className,
                    'inline-flex rounded-[var(--radius-control)] focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none'
                )}
            >
                {@render children?.()}
            </button>
        {/if}
    {/snippet}
</HoverCardTrigger>
