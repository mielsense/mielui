<script lang="ts">
    import * as Tooltip from '@mielui/svelte/components/tooltip';
</script>

<Tooltip.Root delay={10}>
    <Tooltip.Trigger data-testid="icon-trigger">
        <svg aria-hidden="true" width="16" height="16"><rect width="16" height="16" /></svg>
    </Tooltip.Trigger>
    <Tooltip.Content>Bookmark</Tooltip.Content>
</Tooltip.Root>

<Tooltip.Root delay={10}>
    <Tooltip.Trigger data-testid="text-trigger">Share</Tooltip.Trigger>
    <Tooltip.Content>Anyone with the link can view</Tooltip.Content>
</Tooltip.Root>
