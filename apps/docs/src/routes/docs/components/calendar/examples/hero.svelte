<script lang="ts">
    import * as Calendar from '@mielui/svelte/components/calendar';

    let value = $state<string | null>('2026-09-17');
</script>

<div class="flex flex-col items-center gap-4">
    <div class="mielui-plate max-w-full">
        <Calendar.Root bind:value />
    </div>
    <p class="text-sm text-foreground-muted">
        Meeting date<span class="ms-2 font-mono text-foreground">
            {value ?? 'Not selected'}
        </span>
    </p>
</div>
