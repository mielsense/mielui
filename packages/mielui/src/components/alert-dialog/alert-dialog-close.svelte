<script lang="ts">
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import type { MouseEventHandler } from 'svelte/elements';
    import { getDialogContext } from '../dialog/context';
    import type { AlertDialogCloseProps } from '.';

    let {
        class: className,
        children,
        onclick,
        closeOnClick = true,
        element = $bindable<HTMLButtonElement | HTMLAnchorElement>(),
        ...rest
    }: AlertDialogCloseProps = $props();

    const dialog = getDialogContext();

    const handleClick: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement> = (event) => {
        onclick?.(event);
        if (closeOnClick && !event.defaultPrevented) {
            dialog.state.open = false;
        }
    };
</script>

<Button
    bind:element
    data-dialog-cancel
    onclick={handleClick}
    variant="ghost"
    {...rest}
    class={cn(className, 'me-auto flex flex-row items-center justify-center gap-2')}
>
    {@render children?.()}
</Button>
