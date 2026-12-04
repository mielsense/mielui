<script lang="ts">
    import { RefreshIcon } from '@hugeicons/core-free-icons';
    import * as Tooltip from '@mielui/svelte/components/tooltip';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import type { FileUploadButtonProps } from '.';
    import { getFileUploadContext, getFileUploadItem } from './context';

    let { children, disabled, onclick, ...rest }: FileUploadButtonProps = $props();

    const item = getFileUploadItem();
    const root = getFileUploadContext();
    const label = $derived(root.labels?.retry ?? 'Retry upload');
</script>

{#if item().status === 'error' && item().retryable}
    <Tooltip.Root>
        <Tooltip.Trigger
            variant="ghost"
            size="icon"
            {...rest}
            type="button"
            aria-label={`${label}: ${item().file.name}`}
            disabled={disabled || root.disabled}
            onclick={(event) => {
                    onclick?.(event);

                    if (!event.defaultPrevented) {
                        root.retry(item().id);
                    }
                }}
        >
            {#if children}
                {@render children()}
            {:else}
                <HugeiconsIcon icon={RefreshIcon} size={16} />
            {/if}
        </Tooltip.Trigger>
        <Tooltip.Content>{label}</Tooltip.Content>
    </Tooltip.Root>
{/if}
