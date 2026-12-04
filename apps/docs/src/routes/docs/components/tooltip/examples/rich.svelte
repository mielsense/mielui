<script lang="ts">
    import * as Tooltip from '@mielui/svelte/components/tooltip';
</script>

<Tooltip.Provider>
    <Tooltip.Root>
        <Tooltip.Trigger variant="outline">Sync status</Tooltip.Trigger>
        <Tooltip.Content rich>
            <span class="flex items-center gap-2">
                <span aria-hidden="true" class="size-1.5 rounded-full bg-success"></span>
                <span><span class="font-medium">Synced</span> · just now</span>
            </span>
        </Tooltip.Content>
    </Tooltip.Root>
</Tooltip.Provider>
