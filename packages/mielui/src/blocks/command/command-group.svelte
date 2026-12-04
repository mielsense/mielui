<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { CommandGroup, CommandGroupLabel } from '@ui-sdk/svelte/command';
    import type { Snippet } from 'svelte';
    import { getCommandContext } from './context';

    const { state: command } = getCommandContext();

    type Props = {
        children: Snippet;
        class?: string;
        heading: string;
    };

    let { children, class: className, heading, ...rest }: Props = $props();
</script>

<CommandGroup {...rest} aria-label={heading} class="flex flex-col gap-0.5 pt-0.5">
    {#if command.searchContent === ''}
        <CommandGroupLabel class={cn(className, 'mielui-menu-label')}>
            {#snippet render({ props })}
                <p {...props}>{heading}</p>
            {/snippet}
        </CommandGroupLabel>
    {/if}

    {@render children?.()}
</CommandGroup>
