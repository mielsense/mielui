<script lang="ts">
    import * as Dialog from '@mielui/svelte/components/dialog';
    import type { CommandTriggerProps } from '.';

    let { children, ...rest }: CommandTriggerProps = $props();
</script>

<Dialog.Trigger {...rest}> {@render children?.()} </Dialog.Trigger>
