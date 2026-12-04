<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import type { CodeBlockHeaderProps } from '.';

    let { children, class: className, ...rest }: CodeBlockHeaderProps = $props();
</script>

<div
    {...rest}
    data-ui="code-block-header"
    class={cn(className, 'flex w-full flex-row items-center gap-2 p-1')}
>
    {@render children?.()}
</div>
