<script lang="ts">
    import * as RangeCalendar from '@mielui/svelte/components/range-calendar';

    let start = $state('not picked');
    let end = $state('not picked');
</script>

<div class="flex flex-col items-center gap-3">
    <RangeCalendar.Root
        defaultMonth="2026-09"
        onAnchorChange={(anchor) => {
            if (anchor) {
                start = anchor;
                end = 'not picked';
            }
        }}
        onValueChange={(range) => {
            start = range?.[0] ?? 'not picked';
            end = range?.[1] ?? 'not picked';
        }}
    />
    <p class="text-sm text-foreground-muted">Check-in {start}. Check-out {end}.</p>
</div>
