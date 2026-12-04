<script lang="ts">
    import { numberShuffle } from '@mielui/svelte/attachments/number-shuffle';
    import { cn } from '@mielui/svelte/utils';
    import type { FileDiffPlusMinusProps } from '.';
    import { findFileDiffContext } from './context';

    let { class: className, additions, deletions, ...rest }: FileDiffPlusMinusProps = $props();

    const context = findFileDiffContext();
    const resolvedAdditions = $derived(additions ?? context?.additions ?? 0);
    const resolvedDeletions = $derived(deletions ?? context?.deletions ?? 0);
</script>

<span
    {...rest}
    data-ui="file-diff-plus-minus"
    class={cn(
        className,
        'flex shrink-0 items-center gap-2 font-mono text-[length:var(--font-size-label)] font-medium tabular-nums'
    )}
>
    {#if resolvedAdditions > 0}
        <span
            class="text-[var(--mielui-success-text)]"
            {@attach numberShuffle({ value: resolvedAdditions, format: (value) => `+${Math.round(value)}` })}
        >
            +{resolvedAdditions}
        </span>
    {/if}
    {#if resolvedDeletions > 0}
        <span
            class="text-[var(--mielui-error-text)]"
            {@attach numberShuffle({ value: resolvedDeletions, format: (value) => `−${Math.round(value)}` })}
        >
            −{resolvedDeletions}
        </span>
    {/if}
</span>
