<script lang="ts">
    import { cn, pressable } from '@mielui/svelte/utils';
    import { Toggle } from '@ui-sdk/svelte/toggle';
    import type { ToggleGroupItemProps } from '.';
    import { getToggleGroupContext } from './context';

    let { class: className, value, disabled, children, ...rest }: ToggleGroupItemProps = $props();
    const context = getToggleGroupContext();

    const sizes = {
        sm: 'h-[var(--size-control-sm)] px-3 [font-size:var(--font-size-label)]',
        md: 'h-[var(--size-control-md)] px-3.5 [font-size:var(--font-size-label)]',
        lg: 'h-[var(--size-control-lg)] px-4 [font-size:var(--font-size-button)]'
    };
</script>

<Toggle {...rest} {value} {disabled}>
    {#snippet render({ props, state })}
        {const traveling = $derived(context.type === 'single' && !state.disabled)}
        <button
            {...props}
            type="button"
            {@attach pressable}
            data-ui="toggle-group-item"
            data-collection-item
            data-collection-active={context.type === 'single' && state.pressed}
            class={cn(
                className,
                'mielui-press relative z-10 inline-flex select-none items-center justify-center gap-1.5 rounded-[min(calc(var(--radius-control)-var(--spacing)),calc(var(--mielui-toggle-group-item)/2))] hover:cursor-[var(--ui-cursor-interactive)] [font-weight:var(--font-weight-label)] [letter-spacing:var(--tracking-label)] leading-none transition-[color,box-shadow,transform,scale] [transition-duration:var(--motion-duration-press)] ease-[var(--ease-press)] motion-reduce:transition-none focus-visible:outline-none data-disabled:cursor-not-allowed data-disabled:opacity-[var(--opacity-disabled)] [&_svg]:pointer-events-none [&_svg]:shrink-0',
                sizes[context.size],
                state.pressed
                    ? 'text-foreground'
                    : 'bg-transparent text-foreground-muted hover:text-foreground',
                state.pressed && !traveling
                    ? 'mielui-glow mielui-glow-neutral shadow-[var(--mielui-glow-shadow)] focus-visible:shadow-[var(--focus-ring),var(--mielui-glow-shadow)]'
                    : 'focus-visible:shadow-[var(--focus-ring)]'
            )}
        >
            {@render children?.()}
        </button>
    {/snippet}
</Toggle>
