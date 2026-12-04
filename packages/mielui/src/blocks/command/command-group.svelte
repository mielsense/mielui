<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { CommandGroup, CommandGroupLabel } from '@ui-sdk/svelte/command';
    import type { CommandGroupProps } from '.';
    import { getCommandContext } from './context';

    const { state: command } = getCommandContext();

    let { children, class: className, heading, ...rest }: CommandGroupProps = $props();
</script>

<CommandGroup {...rest} aria-label={heading} class={cn(className, 'flex flex-col gap-0.5 pt-0.5')}>
    {#if command.searchContent === ''}
        <CommandGroupLabel class="mielui-menu-label">
            {#snippet render({ props })}
                <p {...props}>{heading}</p>
            {/snippet}
        </CommandGroupLabel>
    {/if}

    {@render children?.()}
</CommandGroup>
