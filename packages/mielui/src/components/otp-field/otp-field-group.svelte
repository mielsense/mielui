<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { OTPInputGroup } from '@ui-sdk/svelte/otp-input';
    import type { OTPFieldGroupProps } from '.';

    let { children: content, class: className, ...rest }: OTPFieldGroupProps = $props();
</script>

<OTPInputGroup>
    {#snippet render({ props })}
        <div
            {...props}
            {...rest}
            data-ui="otp-field-group"
            class={cn(className, 'flex items-center gap-1')}
        >
            {@render content?.()}
        </div>
    {/snippet}
</OTPInputGroup>
