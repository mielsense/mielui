<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { DialogDescription } from '@ui-sdk/svelte/dialog';
    import { descriptionClasses } from '../typography/variants';
    import type { DialogDescriptionProps } from '.';

    let { class: className, children, ...rest }: DialogDescriptionProps = $props();
</script>

<DialogDescription {...rest} class={cn(className, descriptionClasses)}>
    {@render children?.()}
</DialogDescription>
