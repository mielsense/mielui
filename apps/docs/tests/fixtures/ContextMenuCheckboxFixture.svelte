<script lang="ts">
    import * as ContextMenu from '@mielui/svelte/components/context-menu';

    let bookmarks = $state(false);
</script>

<ContextMenu.Root>
    <ContextMenu.Trigger>
        <div data-testid="ctx-trigger" style="padding: 20px">Right-click here</div>
    </ContextMenu.Trigger>
    <ContextMenu.Content>
        <ContextMenu.CheckboxItem
            value="bookmarks"
            bind:checked={bookmarks}
            data-testid="bound-item"
        >
            Show bookmarks
        </ContextMenu.CheckboxItem>
        <ContextMenu.CheckboxItem value="urls" data-testid="free-item">
            Show full URLs
        </ContextMenu.CheckboxItem>
    </ContextMenu.Content>
</ContextMenu.Root>

<output data-testid="bound-value">{bookmarks}</output>
<button
    type="button"
    data-testid="external-toggle"
    onclick={() => {
        bookmarks = !bookmarks;
    }}
>
    Toggle from outside
</button>
