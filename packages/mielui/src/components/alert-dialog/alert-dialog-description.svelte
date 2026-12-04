<script lang="ts">
    import * as Dialog from '@mielui/svelte/components/dialog';
    import type { AlertDialogDescriptionProps } from '.';

    let { class: className, children, ...rest }: AlertDialogDescriptionProps = $props();
</script>

<Dialog.Description {...rest} class={className}>{@render children?.()}</Dialog.Description>
