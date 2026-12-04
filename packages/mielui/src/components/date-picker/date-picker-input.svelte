<script lang="ts">
    import type { WithElement } from '@mielui/svelte/utils';
    import type { HTMLInputAttributes } from 'svelte/elements';
    import DateInput from './date-input.svelte';

    let {
        element = $bindable(null),
        ...rest
    }: WithElement<
        Omit<HTMLInputAttributes, 'type' | 'value' | 'children' | 'form'> & {
            /** The id of the form the date submits with, when it is not inside it. */
            form?: string;
        },
        HTMLInputElement
    > = $props();
</script>

<DateInput {...rest} bind:element />
