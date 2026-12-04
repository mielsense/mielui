<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { TooltipContent } from '@ui-sdk/svelte/tooltip';
    import { tooltipSurface } from '../_internal/surface';
    import type { TooltipContentProps } from '.';
    import { getTooltipContext } from './context';
    import { tooltipContentClass, trackText } from './text';

    let { children, class: className, surface, rich = false }: TooltipContentProps = $props();

    const context = getTooltipContext();
    let text = $state('');

    context.content = {
        get content() {
            return children;
        },
        get text() {
            return text;
        },
        get rich() {
            return rich;
        },
        get className() {
            return cn(className, tooltipSurface(surface));
        }
    };
</script>

{#if !rich}
    <span
        hidden
        {@attach trackText((next) => {
            text = next;
        })}
    >
        {@render children?.()}
    </span>
{/if}

{#if !context.shared}
    <TooltipContent
        side={context.placement}
        sideOffset={8}
        collisionPadding={8}
        data-ui="tooltip-content"
        class={tooltipContentClass(context.content.className)}
    >
        <span class="mielui-tooltip-label">
            {#if rich}
                {@render children?.()}
            {:else}
                {text}
            {/if}
        </span>
    </TooltipContent>
{/if}
