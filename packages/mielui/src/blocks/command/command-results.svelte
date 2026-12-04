<script lang="ts">
    import { cn, travelingHighlight } from '@mielui/svelte/utils';
    import { CommandList } from '@ui-sdk/svelte/command';
    import type { CommandResultsProps } from '.';
    import { findCommandLabels, getCommandContext } from './context';

    const { state: command } = getCommandContext();
    const labels = findCommandLabels();

    let { children, empty, class: className, ...rest }: CommandResultsProps = $props();
</script>

{#snippet defaultEmpty()}
    <p class="text-sm text-foreground-muted">{labels?.()?.empty ?? 'No results found'}</p>
{/snippet}

<CommandList
    aria-label={labels?.()?.results ?? 'Command results'}
    class={cn(className, 'max-h-full overflow-y-auto overscroll-contain p-1 [scrollbar-gutter:stable]')}
    {...rest}
>
    {#snippet render({ props })}
        <div {...props} {@attach travelingHighlight()}>
            {@render children?.()}
            {#if command.searchContent !== '' && command.results.length === 0}
                <div class="flex w-full items-center justify-center p-3">
                    {@render (empty ?? defaultEmpty)()}
                </div>
            {/if}
        </div>
    {/snippet}
</CommandList>
