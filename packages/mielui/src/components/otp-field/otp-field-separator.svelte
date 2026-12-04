<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { OTPInputSeparator } from '@ui-sdk/svelte/otp-input';
    import type { OTPFieldSeparatorProps } from '.';

    let { children: content, class: className, ...rest }: OTPFieldSeparatorProps = $props();
</script>

<OTPInputSeparator>
    {#snippet render({ props })}
        <span
            {...props}
            {...rest}
            data-ui="otp-field-separator"
            class={cn(className, 'text-foreground-muted')}
        >
            {#if content}
                {@render content()}
            {:else}
                −
            {/if}
        </span>
    {/snippet}
</OTPInputSeparator>
