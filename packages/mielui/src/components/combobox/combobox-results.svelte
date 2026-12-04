<script lang="ts">
    import { ScrollArea } from '@mielui/svelte/components/scroll-area';
    import { travelingHighlight } from '@mielui/svelte/utils';
    import { ComboboxEmpty, ComboboxList } from '@ui-sdk/svelte/combobox';
    import type { ComboboxResultsProps } from '.';
    import { findComboboxLabels, getComboboxContext } from './context';

    let { children }: ComboboxResultsProps = $props();
    const labels = findComboboxLabels();
    const context = getComboboxContext();
</script>

<ScrollArea class="min-h-0 min-w-0 max-h-[inherit] flex-1">
    <div {@attach travelingHighlight()} class="mielui-collection-surface flex flex-col gap-0 p-1">
        <ComboboxList
            aria-labelledby={context.trigger?.id || undefined}
            aria-label={context.trigger?.id ? undefined : (labels?.()?.options ?? 'Options')}
            data-ui="combobox-results"
            class="flex flex-col gap-0"
        >
            {@render children?.()}
        </ComboboxList>
        <ComboboxEmpty class="flex w-full items-center justify-center">
            <p
                class="p-3 [font-size:var(--font-size-body)] [font-weight:var(--font-weight-body)] [letter-spacing:var(--tracking-body)] text-foreground-muted"
            >
                {labels?.()?.empty ?? 'No results found'}
            </p>
        </ComboboxEmpty>
    </div>
</ScrollArea>
