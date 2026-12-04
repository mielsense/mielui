<script lang="ts">
    import { cn, type WithElement } from '@mielui/svelte/utils';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import Body from '../calendar/calendar-body.svelte';
    import { calendarClasses } from '../calendar/variants';

    let {
        class: className,
        children,
        element = $bindable(null),
        ...rest
    }: WithElement<
        Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
            /** Replaces the default header and months. */
            children?: Snippet;
        },
        HTMLDivElement
    > = $props();
</script>

<div
    data-ui="date-picker-calendar"
    {...rest}
    bind:this={element}
    class={cn(className, calendarClasses)}
>
    {#if children}
        {@render children()}
    {:else}
        <Body />
    {/if}
</div>
