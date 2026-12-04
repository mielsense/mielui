<script lang="ts">
    import { cn, type WithElement } from '@mielui/svelte/utils';
    import type { HTMLAttributes } from 'svelte/elements';

    let {
        class: className,
        element = $bindable(null),
        children,
        ...rest
    }: WithElement<HTMLAttributes<HTMLElement>> = $props();
</script>

<header
    {...rest}
    bind:this={element}
    data-ui="calendar-header"
    class={cn(className, 'flex min-h-[var(--size-control-sm)] items-center justify-between gap-2')}
>
    {@render children?.()}
</header>
