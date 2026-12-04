<script lang="ts">
    import * as RangeCalendar from '@mielui/svelte/components/range-calendar';

    let value = $state<[string, string] | null>(['2026-09-17', '2026-09-23']);
</script>

<div class="flex max-w-full flex-col items-center gap-4">
    <div class="mielui-plate max-w-full">
        <RangeCalendar.Root bind:value />
    </div>
    <p class="text-center text-sm text-foreground-muted">
        {value?.[0] ?? 'Start date'}
        <span aria-hidden="true">→</span>
        {value?.[1] ?? 'End date'}
    </p>
</div>
