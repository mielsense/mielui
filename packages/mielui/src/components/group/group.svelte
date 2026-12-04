<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import type { GroupProps } from '.';

    let { children, class: className, orientation = 'horizontal', ...rest }: GroupProps = $props();
</script>

<div
    {...rest}
    role="group"
    data-ui="group"
    data-orientation={orientation}
    class={cn(
        className,
        'isolate inline-flex w-fit max-w-full items-stretch [&>*:not([popover]):not([data-ui$=-content])]:relative [&>*:focus-visible]:z-10 [&>*:has(:focus-visible)]:z-10 has-[>[data-ui=group]]:gap-2 [&>[data-ui=input]]:min-w-0 [&>[data-ui=input-control]]:min-w-0',
        orientation === 'horizontal'
            ? '[&>[data-ui].mielui-glow]:my-[var(--border-size)] [&>[data-ui].mielui-glow]:me-[var(--border-size)] [&>[data-ui].mielui-glow:first-child]:ms-[var(--border-size)] [&>[data-ui=group-separator]+.mielui-glow]:ms-[var(--border-size)] has-[>[data-size=sm]]:[--mielui-group-control-size:var(--size-control-sm)] has-[>[data-size=md]]:[--mielui-group-control-size:var(--size-control-md)] has-[>[data-size=lg]]:[--mielui-group-control-size:var(--size-control-lg)] [&>:is([data-ui=button],[data-ui=input],[data-ui=input-control],[data-ui=combobox-trigger])]:h-auto [&>:is([data-ui=button],[data-ui=input],[data-ui=input-control],[data-ui=combobox-trigger])]:min-h-[calc(var(--mielui-group-control-size,var(--size-control-md))-var(--size-hairline))] [&>[data-ui].mielui-glow]:min-h-[calc(var(--mielui-group-control-size,var(--size-control-md))-var(--size-hairline)-var(--border-size)*2)] [&>[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content]):not(:nth-child(1_of_[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content])))]:rounded-s-none [&>[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content]):not(:nth-child(1_of_[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content])))]:border-s-0 [&>[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content]):not(:nth-last-child(1_of_[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content])))]:rounded-e-none [&>[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content]):not(:nth-last-child(1_of_[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content])))]:border-e-0'
            : 'flex-col has-[>[data-size=sm]]:[--mielui-group-control-size:var(--size-control-sm)] has-[>[data-size=md]]:[--mielui-group-control-size:var(--size-control-md)] has-[>[data-size=lg]]:[--mielui-group-control-size:var(--size-control-lg)] [&>[data-ui].mielui-glow]:mx-[var(--border-size)] [&>[data-ui].mielui-glow]:mb-[var(--border-size)] [&>[data-ui].mielui-glow:first-child]:mt-[var(--border-size)] [&>[data-ui=group-separator]+.mielui-glow]:mt-[var(--border-size)] [&>[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content])]:rounded-[min(var(--radius-control),var(--radius-xl))] [&>[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content]):not(:nth-child(1_of_[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content])))]:rounded-t-none [&>[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content]):not(:nth-child(1_of_[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content])))]:border-t-0 [&>[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content]):not(:nth-last-child(1_of_[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content])))]:rounded-b-none [&>[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content]):not(:nth-last-child(1_of_[data-ui]:not([data-ui=group]):not([popover]):not([data-ui$=-content])))]:border-b-0'
    )}
>
    {@render children?.()}
</div>
