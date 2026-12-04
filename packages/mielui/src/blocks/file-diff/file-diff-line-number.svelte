<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import type { FileDiffLineNumberProps } from '.';

    let { value, tone = 'context', class: className, ...rest }: FileDiffLineNumberProps = $props();

    const toneClass = $derived.by(() => {
        if (tone === 'add') {
            return 'text-[var(--mielui-success-text)]';
        }
        if (tone === 'remove') {
            return 'text-[var(--mielui-error-text)]';
        }

        return 'text-foreground-muted';
    });
</script>

<span
    {...rest}
    data-ui="file-diff-line-number"
    data-tone={tone}
    aria-hidden="true"
    class={cn(
        className,
        'w-full shrink-0 truncate pe-2 text-end tabular-nums select-none',
        toneClass
    )}
>
    {value ?? ''}
</span>
