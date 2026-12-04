<script lang="ts">
    import * as Dialog from '@mielui/svelte/components/dialog';
    import { untrack } from 'svelte';
    import type { CommandProps } from '.';
    import { resetCommand, setCommandContext, setCommandLabels } from './context';
    import { createCommandController } from './controller.svelte';

    let { open = $bindable(false), onOpenChange, labels, children }: CommandProps = $props();
    const id = $props.id();

    const controller = createCommandController(id);
    const command = controller.state;
    setCommandContext(controller);
    setCommandLabels(() => labels);

    $effect(() => {
        if (open) {
            untrack(() => resetCommand(command));
        }
    });

    function handleOpenChange(next: boolean) {
        if (!next) {
            command.activeId = undefined;
        }
        onOpenChange?.(next);
    }
</script>

<Dialog.Root bind:open onOpenChange={handleOpenChange}> {@render children?.()} </Dialog.Root>
