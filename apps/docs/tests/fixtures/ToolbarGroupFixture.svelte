<script lang="ts">
    import * as Toolbar from '@mielui/svelte/components/toolbar';

    let {
        value = $bindable('left'),
        onValueChange = () => {}
    }: {
        value?: string;
        onValueChange?: (value: string) => void;
    } = $props();
</script>

<Toolbar.Root aria-label="Paragraph">
    <Toolbar.Group type="single" bind:value {onValueChange} aria-label="Alignment">
        <Toolbar.Item value="left">Left</Toolbar.Item>
        <Toolbar.Item value="center">Center</Toolbar.Item>
    </Toolbar.Group>
    <Toolbar.Separator />
    <Toolbar.Button>Clear</Toolbar.Button>
    <Toolbar.Link href="#help">Help</Toolbar.Link>
</Toolbar.Root>
<p data-testid="alignment">{value}</p>
