<script
    lang="ts"
    generics="TFeatures extends import('@tanstack/svelte-table').TableFeatures, TData extends import('@tanstack/svelte-table').RowData"
>
    import { ArrowDown02Icon, ArrowUp02Icon, ArrowUpDownIcon } from '@hugeicons/core-free-icons';
    import { cn } from '@mielui/svelte/utils';
    import { FlexRender } from '@tanstack/svelte-table';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import type { DataTableColumnHeaderProps } from '.';
    import { findDataTableLabels } from './context';
    import { sortableColumn } from './features';

    let { header, class: className }: DataTableColumnHeaderProps<TFeatures, TData> = $props();
    const labels = findDataTableLabels();
    const column = $derived(sortableColumn(header.column));
    const sorted = $derived(column.getIsSorted?.());
    const next = $derived(column.getNextSortingOrder?.());
    const hint = $derived.by(() => {
        if (next === 'asc') {
            return labels?.()?.sortAscending ?? 'Sort ascending';
        }
        if (next === 'desc') {
            return labels?.()?.sortDescending ?? 'Sort descending';
        }

        return labels?.()?.clearSorting ?? 'Clear sorting';
    });
    const icon = $derived.by(() => {
        if (sorted === 'asc') {
            return ArrowUp02Icon;
        }
        if (sorted === 'desc') {
            return ArrowDown02Icon;
        }

        return ArrowUpDownIcon;
    });
</script>

{#if column.getCanSort?.()}
    <button
        type="button"
        data-ui="data-table-column-header"
        data-sorted={sorted || undefined}
        title={hint}
        class={cn(
            className,
            'group/sort -mx-2 inline-flex min-h-[calc(var(--spacing)*7)] items-center gap-1.5 rounded-[var(--radius-control)] px-2 text-start font-medium text-foreground-muted outline-none hover:cursor-[var(--ui-cursor-interactive)] hover:bg-[var(--color-wash)] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] data-sorted:text-foreground'
        )}
        onclick={(event) => {
            column.toggleSorting?.(undefined, event.shiftKey);
        }}
    >
        <FlexRender {header} />
        <HugeiconsIcon
            {icon}
            size={14}
            aria-hidden="true"
            class={cn(
                'shrink-0 transition-opacity [transition-duration:var(--motion-duration-hover)] motion-reduce:transition-none',
                !sorted &&
                    'opacity-0 group-hover/sort:opacity-60 group-focus-visible/sort:opacity-60'
            )}
        />
    </button>
{:else}
    <FlexRender {header} />
{/if}
