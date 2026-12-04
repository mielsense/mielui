<script lang="ts">
    import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
    import { cn, type WithElement } from '@mielui/svelte/utils';
    import { CalendarNext } from '@ui-sdk/svelte/calendar';
    import type { HTMLButtonAttributes } from 'svelte/elements';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import { button } from '../button/variants';

    let {
        class: className,
        children,
        element = $bindable(null),
        ...rest
    }: WithElement<HTMLButtonAttributes, HTMLButtonElement> = $props();
</script>

<CalendarNext {...rest}>
    {#snippet render({ props })}
        <button
            {...props}
            type="button"
            bind:this={element}
            data-ui="calendar-next-button"
            class={cn(className, button({ variant: 'ghost', size: 'icon' }), 'rtl:rotate-180')}
        >
            {#if children}
                {@render children()}
            {:else}
                <HugeiconsIcon icon={ArrowRight01Icon} size={16} aria-hidden="true" />
            {/if}
        </button>
    {/snippet}
</CalendarNext>
