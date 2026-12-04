<script lang="ts">
    import * as HoverCard from '@mielui/svelte/components/hover-card';

    let { delay = 200, closeDelay = 150, triggerHref = undefined as string | undefined } = $props();
</script>

<button type="button" data-testid="before">Before</button>

<HoverCard.Root {delay} {closeDelay}>
    <HoverCard.Trigger href={triggerHref}>
        <span data-testid="hovercard-trigger">@username</span>
    </HoverCard.Trigger>
    <HoverCard.Content>
        <HoverCard.Title>
            <span data-testid="hovercard-title">User profile</span>
        </HoverCard.Title>
        <HoverCard.Description>
            <span data-testid="hovercard-description">Some descriptive content.</span>
        </HoverCard.Description>
    </HoverCard.Content>
</HoverCard.Root>
