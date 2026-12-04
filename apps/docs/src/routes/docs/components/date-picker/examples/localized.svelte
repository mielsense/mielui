<script lang="ts">
    import type { DatePickerLabels } from '@mielui/svelte/components/date-picker';
    import * as DatePicker from '@mielui/svelte/components/date-picker';

    const labels: DatePickerLabels = {
        trigger: 'Choisir une date',
        content: 'Calendrier',
        invalid: 'Saisissez une date valide.'
    };
</script>

<DatePicker.Root locale="fr-FR" defaultMonth="2026-09" weekStartsOn={1} {labels}>
    <div class="grid w-full max-w-sm gap-2">
        <DatePicker.Label>Date du rendez-vous</DatePicker.Label>
        <div class="flex items-center gap-2">
            <DatePicker.Input name="appointment" />
            <DatePicker.Trigger />
        </div>
    </div>
    <DatePicker.Content>
        <DatePicker.Calendar />
    </DatePicker.Content>
</DatePicker.Root>
