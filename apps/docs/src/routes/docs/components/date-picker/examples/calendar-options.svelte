<script lang="ts">
    import * as DatePicker from '@mielui/svelte/components/date-picker';
    import * as Group from '@mielui/svelte/components/group';

    let value = $state<string | null>(null);
</script>

<div class="w-full max-w-sm">
    <DatePicker.Root
        bind:value
        defaultMonth="2026-09"
        unavailable={{ weekday: [0, 6] }}
        months={2}
        pageBy="page"
        weekdayFormat="narrow"
    >
        <div class="grid gap-2">
            <DatePicker.Label>Delivery date</DatePicker.Label>
            <Group.Root aria-label="Delivery date controls" class="w-full">
                <DatePicker.Input name="delivery" />
                <Group.Separator />
                <DatePicker.Trigger />
            </Group.Root>
        </div>
        <DatePicker.Content>
            <DatePicker.Calendar />
        </DatePicker.Content>
    </DatePicker.Root>
</div>
