<script lang="ts">
    import * as RangeCalendar from '@mielui/svelte/components/range-calendar';

    let value = $state<[string, string] | null>(null);
    let anchor = $state<string | null>(null);
</script>

<div class="flex max-w-full flex-col gap-3">
    <RangeCalendar.Root
        bind:value
        defaultMonth="2026-09"
        months={2}
        pageBy="page"
        onAnchorChange={(next) => {
            anchor = next;
        }}
    />
    <p aria-live="polite" class="px-3 text-sm text-foreground-muted">
        {#if anchor}
            {`Start: ${anchor}. Choose an end date.`}
        {:else if value}
            {`${value[0]} to ${value[1]}`}
        {:else}
            Choose a start and end date, across any month.
        {/if}
    </p>
</div>
