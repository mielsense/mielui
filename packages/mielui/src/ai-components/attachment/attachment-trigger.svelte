<script lang="ts">
    import { Attachment01Icon as Paperclip } from '@hugeicons/core-free-icons';
    import { Button } from '@mielui/svelte/components/button';
    import { cn } from '@mielui/svelte/utils';
    import ToolbarButton from '../../blocks/toolbar/toolbar-button.svelte';
    import { buttonAttributes } from '../../components/_internal/button-attributes';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import type { AttachmentTriggerProps } from '.';
    import { findAttachmentLabels, getAttachmentContext } from './context';

    let {
        children,
        element = $bindable(),
        disabled = false,
        class: className,
        'aria-label': ariaLabel,
        variant = 'ghost',
        size = children ? 'md' : 'icon',
        onclick,
        ...rest
    }: AttachmentTriggerProps = $props();
    const labels = findAttachmentLabels();

    const context = getAttachmentContext();
    const isDisabled = $derived(context.disabled || !!disabled);

    function handleClick(event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement }) {
        onclick?.(event);
        if (!event.defaultPrevented) {
            context.open();
        }
    }
</script>

<ToolbarButton {...buttonAttributes(rest)} disabled={isDisabled} onclick={handleClick}>
    {#snippet render({ props })}
        <Button
            bind:element
            {...props}
            type="button"
            {variant}
            {size}
            data-ui="attachment-trigger"
            data-state={isDisabled ? 'disabled' : 'idle'}
            aria-label={ariaLabel ?? labels?.()?.add ?? 'Add attachments'}
            disabled={isDisabled}
            class={cn(className, 'text-foreground-muted hover:text-foreground')}
        >
            <HugeiconsIcon icon={Paperclip} size={17} strokeWidth={2} aria-hidden="true" />
            {@render children?.()}
        </Button>
    {/snippet}
</ToolbarButton>
