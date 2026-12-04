<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { SelectValue } from '@ui-sdk/svelte/select';
    import type { SelectValueProps } from '.';

    let { placeholder = 'Select', class: className }: SelectValueProps = $props();
</script>

<SelectValue
    {placeholder}
    data-ui="select-value"
    class={cn(
        className,
        'min-w-0 truncate text-foreground data-placeholder:text-foreground-muted'
    )}
/>
