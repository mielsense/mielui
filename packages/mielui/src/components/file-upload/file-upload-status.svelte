<script lang="ts">
    import { AlertCircleIcon, CheckmarkCircle02Icon } from '@hugeicons/core-free-icons';
    import { motion } from '@humanspeak/svelte-motion';
    import { numberShuffle } from '@mielui/svelte/attachments/number-shuffle';
    import { Spinner } from '@mielui/svelte/components/spinner';
    import { cn } from '@mielui/svelte/utils';
    import HugeiconsIcon from '../../hugeicons-icon.svelte';
    import type { FileUploadEntry, FileUploadPartProps } from '.';
    import { getFileUploadContext, getFileUploadItem } from './context';

    const statusTones: Partial<Record<FileUploadEntry['status'], string>> = {
        error: 'text-[var(--mielui-error-text)]',
        complete: 'text-[var(--mielui-success-text)]'
    };

    let { children, class: className, ...rest }: FileUploadPartProps = $props();

    const item = getFileUploadItem();
    const root = getFileUploadContext();
</script>

<div
    {...rest}
    role="status"
    aria-live="polite"
    data-ui="file-upload-status"
    class={cn(className, 'text-xs', statusTones[item().status] ?? 'text-foreground-muted')}
>
    {#if children}
        {@render children()}
    {:else}
        {#key item().status}
            <motion.div
                class="flex items-center gap-1.5"
                initial={{ opacity: 0, y: root.duration ? 3 : 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: root.duration }}
            >
                {#if item().status === 'complete'}
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} />
                    <span>{root.labels?.uploaded ?? 'Uploaded'}</span>
                {:else if item().status === 'error'}
                    <HugeiconsIcon icon={AlertCircleIcon} size={14} class="shrink-0" />
                    <span class="break-words">{item().error}</span>
                {:else}
                    <Spinner size={14} />
                    <span>{root.labels?.uploading ?? 'Uploading'}</span>
                    {#if item().progress === undefined}
                        <span aria-hidden="true">…</span>
                    {:else}
                        <span aria-hidden="true" class="tabular-nums">
                            <span
                                {@attach numberShuffle({ value: Math.round(item().progress ?? 0) })}
                            >
                                {Math.round(item().progress ?? 0)}
                            </span>%
                        </span>
                    {/if}
                {/if}
            </motion.div>
        {/key}
    {/if}
</div>
