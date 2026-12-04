<script lang="ts">
    import * as Drawer from '@mielui/svelte/components/drawer';
</script>

<Drawer.Root dismissible={false}>
    <Drawer.Trigger>Open drawer</Drawer.Trigger>
    <Drawer.Overlay />
    <Drawer.Content>
        <Drawer.Header>
            <Drawer.Title>Unsaved changes</Drawer.Title>
            <Drawer.Description>
                Escape, outside presses, and swipes leave this drawer open.
            </Drawer.Description>
        </Drawer.Header>
        <Drawer.Footer>
            <Drawer.Close>Discard and close</Drawer.Close>
        </Drawer.Footer>
    </Drawer.Content>
</Drawer.Root>
