<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { PopoverTitle } from '@ui-sdk/svelte/popover';
    import type { PopoverTitleProps } from '.';

    let { children, class: className, ...rest }: PopoverTitleProps = $props();
</script>

<PopoverTitle
    {...rest}
    class={cn(
        className,
        'm-0 [font-family:var(--font-header)] [font-size:var(--font-size-body)] [font-weight:var(--font-weight-header)] [letter-spacing:var(--tracking-header)] text-balance leading-tight text-foreground'
    )}
>
    {@render children?.()}
</PopoverTitle>
