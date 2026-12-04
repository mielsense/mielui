<script lang="ts">
    import { motion } from '@humanspeak/svelte-motion';
    import { cn } from '@mielui/svelte/utils';
    import { Progress } from '@ui-sdk/svelte/progress';
    import type { FileUploadPartProps } from '.';
    import { getFileUploadContext, getFileUploadItem } from './context';

    let { children, class: className, ...rest }: FileUploadPartProps = $props();

    const item = getFileUploadItem();
    const root = getFileUploadContext();
</script>

{#if item().status === 'uploading'}
    <Progress
        {...rest}
        value={item().progress ?? null}
        data-ui="file-upload-progress"
        aria-label={rest['aria-label'] ??
            root.labels?.uploadingFile?.(item().file.name) ??
            `Uploading ${item().file.name}`}
        class={cn(className, 'h-1.5 overflow-hidden rounded-full bg-secondary')}
    >
        {#if children}
            {@render children()}
        {:else}
            <motion.div
                class="h-full origin-left rounded-full bg-primary rtl:origin-right"
                initial={false}
                animate={{ scaleX: (item().progress ?? 0) / 100 }}
                transition={{ duration: root.duration }}
            />
        {/if}
    </Progress>
{/if}
