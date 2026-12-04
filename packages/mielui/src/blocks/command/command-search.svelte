<script lang="ts">
    import { Search01Icon as Search } from '@hugeicons/core-free-icons';
    import { cn } from '@mielui/svelte/utils';
    import { CommandInput } from '@ui-sdk/svelte/command';
    import { onDestroy } from 'svelte';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import type { CommandSearchProps } from '.';
    import { findCommandLabels, getCommandContext } from './context';
    import { DEFAULT_COMMAND_SEARCH_THRESHOLD } from './search';

    let {
        class: className,
        threshold = DEFAULT_COMMAND_SEARCH_THRESHOLD,
        icon,
        count,
        announcement,
        ...rest
    }: CommandSearchProps = $props();

    const controller = getCommandContext();
    const labels = findCommandLabels();
    const detachSearch = controller.attachSearch({
        get threshold() {
            return threshold;
        }
    });

    let spoken = $state('');

    const resultCount = $derived(controller.navigable.length);

    onDestroy(detachSearch);

    function defaultAvailable(count: number) {
        if (count === 0) {
            return 'No command matches.';
        }

        return `${count} ${count === 1 ? 'command' : 'commands'} available.`;
    }

    $effect(() => {
        const count = resultCount;
        const available = labels?.()?.available;
        const timer = setTimeout(() => {
            spoken = available ? available(count) : defaultAvailable(count);
        }, 400);
        return () => {
            clearTimeout(timer);
        };
    });
</script>

{#snippet defaultIcon()}
    <HugeiconsIcon
        icon={Search}
        size={15}
        strokeWidth={1.75}
        class="shrink-0 text-foreground-muted"
    />
{/snippet}

{#snippet defaultCount(total: number)}
    <span>{total}</span>
{/snippet}

{#snippet defaultAnnouncement(message: string)}
    {message}
{/snippet}

<div
    class="flex h-[var(--size-touch)] w-full shrink-0 items-center gap-2.5 border-b-[length:var(--border-size)] border-border px-3"
>
    {@render (icon ?? defaultIcon)()}
    <CommandInput
        class={cn(
            className,
            'min-w-0 flex-1 bg-transparent text-[length:var(--font-size-body)] [font-weight:var(--font-weight-body)] [letter-spacing:var(--tracking-body)] text-foreground placeholder:text-foreground-muted focus-visible:outline-none'
        )}
        placeholder={labels?.()?.searchPlaceholder ?? 'Type a command or search...'}
        aria-label={labels?.()?.search ?? 'Search commands'}
        {...rest}
    />
    <span
        class="min-w-[3ch] text-end font-mono text-[length:var(--font-size-meta)] tabular-nums text-foreground-muted"
        aria-hidden="true"
    >
        {@render (count ?? defaultCount)(resultCount)}
    </span>
    <span role="status" aria-live="polite" class="sr-only">
        {@render (announcement ?? defaultAnnouncement)(spoken)}
    </span>
</div>
