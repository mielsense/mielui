<script lang="ts">
    import * as Dialog from '@mielui/svelte/components/dialog';
    import type { AlertDialogTriggerProps } from '.';

    let { element = $bindable(), children, ...rest }: AlertDialogTriggerProps = $props();
</script>

<Dialog.Trigger {...rest} bind:element> {@render children?.()} </Dialog.Trigger>
