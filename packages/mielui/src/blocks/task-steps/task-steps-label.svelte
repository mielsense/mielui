<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import type { TaskStepsLabelProps } from '.';
    import { getTaskStepContext } from './context';

    let { children, class: className, ...rest }: TaskStepsLabelProps = $props();
    const item = getTaskStepContext();
    const toneClass = $derived.by(() => {
        if (item.status === 'pending') {
            return 'text-foreground-muted';
        }
        if (item.status === 'error') {
            return 'text-[var(--mielui-error-text)]';
        }

        return 'text-foreground';
    });
</script>
<span
    {...rest}
    data-ui="task-steps-label"
    class={cn(
        className,
        'min-w-0 flex-1 truncate text-[length:var(--font-size-label)] font-medium transition-colors [transition-duration:var(--motion-duration-hover)] motion-reduce:transition-none',
        toneClass
    )}
>
    {@render children?.()}
</span>
