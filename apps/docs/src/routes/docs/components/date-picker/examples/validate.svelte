<script lang="ts">
    import * as DatePicker from '@mielui/svelte/components/date-picker';
    import * as Group from '@mielui/svelte/components/group';

    let value = $state<string | null>('2026-09-14');
    let error = $state('');
</script>

<div class="w-full max-w-sm">
    <DatePicker.Root
        bind:value
        onValueChange={(next, details) => {
            if (next?.endsWith('-13')) {
                details.cancel();
                error = 'We never launch on the 13th.';
                return;
            }
            error = '';
        }}
    >
        <div class="grid gap-2">
            <DatePicker.Label>Launch date</DatePicker.Label>
            <Group.Root aria-label="Launch date controls" class="w-full">
                <DatePicker.Input name="launch" />
                <Group.Separator />
                <DatePicker.Trigger />
            </Group.Root>
            <p class="min-h-5 text-sm text-[var(--mielui-error-text)]">{error}</p>
        </div>
        <DatePicker.Content>
            <DatePicker.Calendar />
        </DatePicker.Content>
    </DatePicker.Root>
</div>
