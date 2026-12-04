<script lang="ts">
    import * as Dialog from '@mielui/svelte/components/dialog';
    import { cn } from '@mielui/svelte/utils';
    import type { AlertDialogHeaderProps } from '.';

    let { class: className, children, ...rest }: AlertDialogHeaderProps = $props();
</script>

<Dialog.Header {...rest} class={cn(className, 'gap-3')}> {@render children?.()} </Dialog.Header>
