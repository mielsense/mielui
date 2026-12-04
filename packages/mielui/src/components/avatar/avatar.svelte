<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import type { AvatarProps } from '.';
    import { type AvatarContext, setAvatarContext } from './context';
    import { avatar } from './variants';

    let {
        class: className,
        size = 'md',
        shape = 'circle',
        children,
        ...rest
    }: AvatarProps = $props();

    const context = $state<AvatarContext>({ loadedImages: {} });

    setAvatarContext(context);
</script>

<span data-ui="avatar" class={cn(className, avatar({ size, shape }))} {...rest}>
    {@render children?.()}
</span>
