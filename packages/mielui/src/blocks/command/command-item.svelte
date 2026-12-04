<script lang="ts">
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import { CommandItem as CommandItemPrimitive } from '@ui-sdk/svelte/command';
    import { untrack } from 'svelte';
    import { getDialogContext } from '../../components/dialog/context';
    import type { CommandItem, CommandItemProps } from '.';
    import { getCommandContext } from './context';

    const controller = getCommandContext();
    const { state: command } = controller;
    const dialog = getDialogContext();
    const localId = $props.id();
    const itemId = `${command.id}-option-${localId}`;

    let {
        children,
        name,
        value,
        class: className,
        callback,
        disabled = false,
        href,
        onclick,
        ...rest
    }: CommandItemProps = $props();

    const resolvedName = $derived(value ?? name ?? '');
    const item = {
        id: itemId,
        get name() {
            return resolvedName;
        },
        get disabled() {
            return disabled;
        }
    } satisfies CommandItem;

    $effect(() => {
        return untrack(() => {
            return controller.register(item);
        });
    });

    function activate() {
        dialog.state.open = false;
        callback?.();
        onclick?.();
    }
</script>

<CommandItemPrimitive value={itemId} label={resolvedName} {disabled} onSelect={activate}>
    {#snippet render({ props })}
        <Button
            {...rest}
            {...props}
            tabindex={-1}
            data-collection-item
            {disabled}
            {href}
            class={cn(className, 'mielui-menu-item justify-start gap-2')}
            unstyled
        >
            <div class="flex w-full items-center gap-2 text-start">
                {@render children?.()}
            </div>
        </Button>
    {/snippet}
</CommandItemPrimitive>
