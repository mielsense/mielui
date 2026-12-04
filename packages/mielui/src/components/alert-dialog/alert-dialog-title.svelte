<script lang="ts">
    import * as Dialog from '@mielui/svelte/components/dialog';
    import type { AlertDialogTitleProps } from '.';

    let { class: className, children, ...rest }: AlertDialogTitleProps = $props();
</script>

<Dialog.Title {...rest} class={className}>{@render children?.()}</Dialog.Title>
