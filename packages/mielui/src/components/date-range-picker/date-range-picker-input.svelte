<script lang="ts">
    import type { WithElement } from '@mielui/svelte/utils';
    import type { HTMLInputAttributes } from 'svelte/elements';
    import DateInput from '../date-picker/date-input.svelte';

    let {
        type = 'start',
        element = $bindable(null),
        ...rest
    }: WithElement<
        Omit<HTMLInputAttributes, 'type' | 'value' | 'children' | 'form'> & {
            /** Which end of the range it edits. */
            type?: 'start' | 'end';
            /** The id of the form the date submits with, when it is not inside it. */
            form?: string;
        },
        HTMLInputElement
    > = $props();
</script>

<DateInput {...rest} bind:element end={type === 'end'} data-ui="date-range-picker-input" />
