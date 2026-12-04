<script lang="ts">
    import * as Dialog from '@mielui/svelte/components/dialog';
    import { Toaster } from '@mielui/svelte/components/toast';

    let { open = $bindable(false) } = $props();
</script>

<Toaster />

<Dialog.Root bind:open>
    <Dialog.Content>
        <Dialog.Header>
            <Dialog.Title>Dialog Title</Dialog.Title>
        </Dialog.Header>
        <Dialog.Body>
            <button type="button" data-testid="inside">Inside</button>
        </Dialog.Body>
    </Dialog.Content>
</Dialog.Root>
