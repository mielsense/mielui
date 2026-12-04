<script lang="ts">
    import * as Dialog from '@mielui/svelte/components/dialog';
    import { untrack } from 'svelte';
    import type { CommandProps } from '.';
    import { setCommandContext, setCommandLabels } from './context';
    import { createCommandController } from './controller.svelte';

    let { open = $bindable(false), onOpenChange, labels, children }: CommandProps = $props();
    const id = $props.id();

    const controller = createCommandController(id);
    setCommandContext(controller);
    setCommandLabels(() => labels);

    $effect(() => {
        if (open) {
            untrack(() => controller.reset());
        }
    });

    function handleOpenChange(next: boolean) {
        if (!next) {
            controller.state.activeId = undefined;
        }
        onOpenChange?.(next);
    }
</script>

<Dialog.Root bind:open onOpenChange={handleOpenChange}> {@render children?.()} </Dialog.Root>
