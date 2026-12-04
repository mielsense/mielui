<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { Toolbar } from '@ui-sdk/svelte/toolbar';
    import { defaultToolbarContext, setToolbarContext } from '../../blocks/toolbar/context';
    import type { ComposerToolbarProps } from '.';
    import { findComposerLabels, getComposerContext } from './context';

    let {
        children,
        class: className,
        variant = 'default',
        'aria-label': ariaLabel,
        ...rest
    }: ComposerToolbarProps = $props();

    const labels = findComposerLabels();
    const context = getComposerContext();
    const joined = $derived(variant !== 'inset');

    setToolbarContext(defaultToolbarContext);

    $effect(() => {
        if (joined) {
            context.setJoinedToolbar(true);
            return () => {
                context.setJoinedToolbar(false);
            };
        }
    });
</script>

<Toolbar {...rest} aria-label={ariaLabel ?? labels?.()?.toolbar ?? 'Message actions'}>
    {#snippet render({ props })}
        <div
            {...props}
            data-ui="composer-toolbar"
            data-variant={variant}
            data-state={context.status}
            class={cn(
                className,
                'flex min-w-0 flex-wrap items-center justify-between gap-2 [--size-control-md:var(--size-control-sm)] [--size-icon-md:calc(var(--size-control-sm)-var(--size-hairline))] [&_[data-variant=outline]]:rounded-[var(--radius-control)] [&_[data-variant=outline]]:border-border [&_[data-variant=outline]]:shadow-none [&_[data-variant=outline]:not(:hover,[data-open])]:bg-transparent [&_[data-variant=outline]]:focus-visible:shadow-[var(--focus-ring)]',
                joined
                    ? 'mielui-inset-surface -mt-[var(--composer-toolbar-overlap)] min-h-9 rounded-t-none bg-[var(--color-field)] px-2.5 pt-[calc(var(--spacing)*1.5+var(--composer-toolbar-overlap))] pb-2.5 shadow-none [--composer-toolbar-overlap:calc(var(--size-hairline)/2*var(--composer-toolbar-overlap-scale,1))]'
                    : 'min-h-9 p-1.5'
            )}
        >
            {@render children?.()}
        </div>
    {/snippet}
</Toolbar>
