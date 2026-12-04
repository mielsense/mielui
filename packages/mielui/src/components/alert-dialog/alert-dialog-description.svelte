<script lang="ts">
    import * as Dialog from '@mielui/svelte/components/dialog';
    import type { DefaultProps } from '@mielui/svelte/utils';

    let { class: className, children, ...rest }: DefaultProps = $props();
</script>

<Dialog.Description {...rest} class={className}>{@render children?.()}</Dialog.Description>
