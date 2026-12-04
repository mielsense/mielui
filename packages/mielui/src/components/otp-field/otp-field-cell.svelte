<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { OTPInputSlot } from '@ui-sdk/svelte/otp-input';
    import Caret from '../_internal/caret.svelte';
    import type { OTPFieldCellProps } from '.';

    let {
        cell,
        element = $bindable(null),
        class: className,
        ...rest
    }: OTPFieldCellProps = $props();
</script>

<OTPInputSlot index={cell.index}>
    {#snippet render({ props, state })}
        <div
            {...props}
            {...rest}
            bind:this={element}
            data-ui="otp-field-cell"
            class={cn(
                className,
                'relative flex size-[var(--size-control-lg)] shrink-0 items-center justify-center rounded-[var(--radius-control)] border-[length:var(--border-size)] border-[var(--color-input)] bg-[var(--color-field)] text-[var(--color-field-foreground)] tabular-nums [font-size:var(--font-size-header)] [font-weight:var(--font-weight-label)] transition-[border-color,box-shadow] [transition-duration:var(--motion-duration-hover)] ease-[var(--ease-out)] data-active:z-10 data-active:border-primary data-active:shadow-[var(--focus-ring)] motion-reduce:transition-none'
            )}
        >
            {state.char ?? ''}
            {#if state.hasFakeCaret}
                <Caret class="pointer-events-none absolute h-4 w-0.5 rounded-full bg-primary" />
            {/if}
        </div>
    {/snippet}
</OTPInputSlot>
