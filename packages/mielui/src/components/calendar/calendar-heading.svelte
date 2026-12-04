<script lang="ts">
    import { cn, type WithElement } from '@mielui/svelte/utils';
    import type { CalendarHeadingState } from '@ui-sdk/core/calendar';
    import { CalendarHeading } from '@ui-sdk/svelte/calendar';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';

    let {
        class: className,
        element = $bindable(null),
        children,
        ...rest
    }: WithElement<
        Omit<HTMLAttributes<HTMLHeadingElement>, 'children'> & {
            /** Custom content, from the months shown and their label. */
            children?: Snippet<[CalendarHeadingState]>;
        },
        HTMLHeadingElement
    > = $props();
</script>

<CalendarHeading {...rest}>
    {#snippet render({ props, state })}
        <h2
            {...props}
            bind:this={element}
            data-ui="calendar-heading"
            class={cn(
                className,
                'text-center text-sm font-medium tabular-nums text-foreground [letter-spacing:var(--tracking-header)]'
            )}
        >
            {#if children}
                {@render children(state)}
            {:else}
                {state.label}
            {/if}
        </h2>
    {/snippet}
</CalendarHeading>
