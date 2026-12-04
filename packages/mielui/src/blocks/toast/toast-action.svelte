<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import type { HTMLButtonAttributes } from 'svelte/elements';
    import { buttonAttributes } from '../../components/_internal/button-attributes';
    import { Button } from '../../components/button';
    import { getToastContext } from './context';
    import type { ToastAction } from './lib.svelte';

    let {
        action,
        children,
        class: className,
        ...rest
    }: HTMLButtonAttributes & { action: ToastAction } = $props();

    const context = getToastContext();
    const attributes = $derived(buttonAttributes(rest));
</script>

<Button
    {...attributes}
    type="button"
    variant={action.variant ?? 'outline'}
    size="sm"
    data-ui="toast-action"
    class={cn(className, 'shrink-0')}
    onclick={(event) => {
        attributes.onclick?.(event);
        if (event.defaultPrevented) {
            return;
        }
        action.callback();
        context.toast.exit?.();
    }}
>
    {#if children}
        {@render children()}
    {:else}
        {action.label}
    {/if}
</Button>
