<script lang="ts">
    import * as Calendar from '@mielui/svelte/components/calendar';

    let value = $state<string | null>('2026-09-17');
    let month = $state('September 2026');
</script>

<div class="flex flex-col items-center gap-3">
    <Calendar.Root
        bind:value
        deselectable={false}
        onMonthChange={(next) => {
            month = new Date(`${next}-01T00:00:00Z`).toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric',
                timeZone: 'UTC'
            });
        }}
    />
    <p class="text-sm text-foreground-muted">
        Showing {month}. Selected {value ?? 'nothing'}, and a second click keeps it.
    </p>
</div>
