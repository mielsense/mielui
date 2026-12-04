<script lang="ts">
    import * as Drawer from '@mielui/svelte/components/drawer';

    let { open = $bindable(false), side = 'bottom' as 'top' | 'right' | 'bottom' | 'left' } =
        $props();
</script>

<Drawer.Root bind:open {side}>
    <Drawer.Trigger data-testid="trigger">Open drawer</Drawer.Trigger>
    <Drawer.Overlay />
    <Drawer.Content>
        <Drawer.Handle />
        <Drawer.Header>
            <Drawer.Title>Drawer Title</Drawer.Title>
            <Drawer.Description>Drawer Description</Drawer.Description>
        </Drawer.Header>
        <Drawer.Body>
            <button type="button" data-testid="inside">Inside</button>
        </Drawer.Body>
        <Drawer.Footer>
            <Drawer.Close>Close</Drawer.Close>
        </Drawer.Footer>
    </Drawer.Content>
</Drawer.Root>
