<script lang="ts">
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { getDialogContext } from '../dialog/context';
    import type { AlertDialogActionProps } from '.';

    let {
        class: className,
        children,
        onclick,
        closeOnClick = true,
        element = $bindable<HTMLButtonElement | HTMLAnchorElement>(),
        variant,
        ...rest
    }: AlertDialogActionProps = $props();

    const dialog = getDialogContext();
    const confirmVariant = $derived(variant ?? (dialog.state.error ? 'destructive' : 'primary'));

    function handleClick(event: MouseEvent) {
        onclick?.(event);
        if (closeOnClick && !event.defaultPrevented) {
            dialog.state.open = false;
        }
    }
</script>

<Button
    {...rest}
    bind:element
    variant={confirmVariant}
    onclick={handleClick}
    class={cn(className, 'ms-auto flex flex-row items-center justify-center gap-2')}
>
    {@render children?.()}
</Button>
