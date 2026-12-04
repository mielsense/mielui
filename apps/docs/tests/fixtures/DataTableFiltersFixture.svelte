<script lang="ts">
    import type { DataTableLabels } from '@mielui/svelte/components/data-table';
    import * as DataTable from '@mielui/svelte/components/data-table';
    import { createTable } from '@tanstack/svelte-table';
    import {
        columns,
        features,
        filters,
        members
    } from '../../src/routes/docs/components/data-table/examples/data';

    let {
        labels
    }: {
        labels?: DataTableLabels;
    } = $props();

    const table = createTable({
        features,
        columns,
        data: members,
        getRowId: (member) => member.id,
        initialState: {
            columnFilters: [
                {
                    id: 'role',
                    value: ['Owner']
                }
            ]
        }
    });
</script>

<DataTable.Root {table} {labels}>
    {#snippet children()}
        <DataTable.Filters {table} {filters} />
    {/snippet}
</DataTable.Root>
