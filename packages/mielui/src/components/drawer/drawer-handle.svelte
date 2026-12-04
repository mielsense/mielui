<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import type { DrawerHandleProps } from '.';

    let {
        element = $bindable(null),
        children,
        class: className,
        ...rest
    }: DrawerHandleProps = $props();
</script>

<div
    {...rest}
    bind:this={element}
    aria-hidden="true"
    data-ui="drawer-handle"
    class={cn(
        className,
        'mx-auto mt-2.5 mb-1 h-1 w-10 shrink-0 rounded-full bg-[var(--color-border-strong)] hover:bg-[var(--mielui-control-border)] active:bg-[var(--mielui-control-border)]',
        'group-data-[side=top]/drawer:order-last group-data-[side=top]/drawer:mt-1 group-data-[side=top]/drawer:mb-2.5',
        'group-data-[side=left]/drawer:absolute group-data-[side=left]/drawer:top-1/2 group-data-[side=left]/drawer:right-2 group-data-[side=left]/drawer:m-0 group-data-[side=left]/drawer:h-10 group-data-[side=left]/drawer:w-1 group-data-[side=left]/drawer:-translate-y-1/2',
        'group-data-[side=right]/drawer:absolute group-data-[side=right]/drawer:top-1/2 group-data-[side=right]/drawer:left-2 group-data-[side=right]/drawer:m-0 group-data-[side=right]/drawer:h-10 group-data-[side=right]/drawer:w-1 group-data-[side=right]/drawer:-translate-y-1/2'
    )}
>
    {@render children?.()}
</div>
