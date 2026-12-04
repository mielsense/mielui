<script lang="ts">
    import type { FileUploadEntry } from '@mielui/svelte/components/file-upload';
    import {
        setFileUploadContext,
        setFileUploadItem
    } from '@mielui/svelte/components/file-upload/context';
    import Progress from '@mielui/svelte/components/file-upload/file-upload-progress.svelte';

    let { item, label }: { item: FileUploadEntry; label?: string } = $props();

    setFileUploadContext({
        labels: undefined,
        get summary() {
            return {
                items: [item],
                total: 1,
                uploading: 1,
                complete: 0
            };
        },
        disabled: false,
        dragging: false,
        duration: 0,
        open: () => {},
        remove: () => {},
        retry: () => {}
    });
    setFileUploadItem(() => item);
</script>

<Progress aria-label={label} />
