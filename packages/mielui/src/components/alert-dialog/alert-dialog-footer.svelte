<script lang="ts">
    import * as Dialog from '@mielui/svelte/components/dialog';
    import type { AlertDialogFooterProps } from '.';

    let { children, ...rest }: AlertDialogFooterProps = $props();
</script>

<Dialog.Footer {...rest}> {@render children?.()} </Dialog.Footer>
