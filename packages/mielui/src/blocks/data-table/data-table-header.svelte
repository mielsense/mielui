<script
    lang="ts"
    generics="TFeatures extends import('@tanstack/svelte-table').TableFeatures, TData extends import('@tanstack/svelte-table').RowData"
>
    import { cn } from '@mielui/svelte/utils';
    import * as Table from '../../components/table';
    import type { DataTableHeaderProps } from '.';
    import { findDataTableLabels } from './context';
    import ColumnHeader from './data-table-column-header.svelte';
    import Selection from './data-table-selection.svelte';
    import { selectedRow, selection, sortableColumn } from './features';

    let {
        table,
        class: className,
        selectable = false,
        header: content,
        ...rest
    }: DataTableHeaderProps<TFeatures, TData> = $props();
    const labels = findDataTableLabels();
    const selectionApi = $derived(selection(table));
    const canSelect = $derived(selectable && !!selectionApi.toggleAllPageRowsSelected);

    function ariaSort(sorted: false | 'asc' | 'desc' | undefined) {
        if (sorted === 'asc') {
            return 'ascending';
        }
        if (sorted === 'desc') {
            return 'descending';
        }

        return undefined;
    }
</script>
<Table.Header {...rest} class={cn(className, '[&_th]:py-1.5')}>
    {#each table.getHeaderGroups() as group, groupIndex (group.id)}
        <Table.Row>
            {#if canSelect && groupIndex === 0}
                <Table.Head rowspan={table.getHeaderGroups().length} class="w-12">
                    <Selection
                        label={labels?.()?.selectPage ?? 'Select rows on this page'}
                        checked={selectionApi.getIsAllPageRowsSelected?.() ?? false}
                        indeterminate={selectionApi.getIsSomePageRowsSelected?.() ?? false}
                        disabled={!table.getRowModel().rows.some((row) => selectedRow(row).getCanSelect?.())}
                        onCheckedChange={(checked) => {
                            selectionApi.toggleAllPageRowsSelected?.(checked);
                        }}
                    />
                </Table.Head>
            {/if}
            {#each group.headers as header (header.id)}
                {const column = $derived(sortableColumn(header.column))}
                {const sorted = $derived(column.getIsSorted?.())}
                <Table.Head colspan={header.colSpan} aria-sort={ariaSort(sorted)}>
                    {#if !header.isPlaceholder}
                        {#if content}
                            {@render content(header)}
                        {:else}
                            <ColumnHeader {header} />
                        {/if}
                    {/if}
                </Table.Head>
            {/each}
        </Table.Row>
    {/each}
</Table.Header>
