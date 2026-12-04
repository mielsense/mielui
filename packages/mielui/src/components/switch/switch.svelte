<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import { Switch as SwitchPrimitive, SwitchThumb } from '@ui-sdk/svelte/switch';
    import { fieldMetadata } from '../_internal/field-metadata';
    import type { SwitchProps } from '.';

    let {
        checked = $bindable(false),
        label,
        description,
        disabled = false,
        class: className,
        element = $bindable<HTMLButtonElement | undefined>(),
        id,
        name,
        value,
        form,
        onCheckedChange,
        ...rest
    }: SwitchProps = $props();

    const generatedId = $props.id();
    const metadata = $derived(
        fieldMetadata({
            id: id ?? generatedId,
            metadataId: generatedId,
            label,
            description,
            ariaLabel: rest['aria-label'],
            labelledBy: rest['aria-labelledby'],
            describedBy: rest['aria-describedby']
        })
    );

    const buttonClasses =
        'group relative inline-flex h-5 w-11 shrink-0 items-center rounded-full p-[var(--size-hairline)] hover:cursor-[var(--ui-cursor-interactive)] transition-[background-color,box-shadow] [transition-duration:var(--motion-duration-hover)] ease-[var(--ease-out)] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-0 focus-visible:shadow-[var(--focus-ring)] disabled:cursor-not-allowed disabled:opacity-[var(--opacity-disabled)]';
</script>

<div
    class={cn(
        'flex min-h-[var(--size-touch)] flex-row gap-2.5 md:min-h-0',
        description ? 'items-start' : 'items-center'
    )}
>
    <SwitchPrimitive
        {...rest}
        bind:checked
        disabled={disabled ?? undefined}
        name={name ?? undefined}
        value={value === undefined || value === null ? undefined : String(value)}
        form={form ?? undefined}
        onCheckedChange={(next) => {
            onCheckedChange?.(next);
        }}
    >
        {#snippet render({ props, state })}
            <button
                {...props}
                bind:this={element}
                type="button"
                id={metadata.controlId}
                aria-labelledby={metadata.labelledBy}
                aria-describedby={metadata.describedBy}
                data-ui="switch"
                class={cn(
                    className,
                    buttonClasses,
                    state.checked
                        ? 'bg-[color-mix(in_oklab,var(--color-primary)_92%,var(--color-foreground))] dark:bg-primary'
                        : 'bg-[var(--color-border-strong)]'
                )}
            >
                <SwitchThumb>
                    {#snippet render({ props: thumb })}
                        <span
                            {...thumb}
                            aria-hidden="true"
                            class={cn(
                                'mielui-glow mielui-glow-neutral block h-full w-6 shrink-0 rounded-full shadow-[var(--mielui-glow-shadow)] dark:[--mielui-glow-color:var(--color-foreground)] will-change-transform transition-[translate] [transition-duration:var(--motion-duration-spring)] ease-[var(--ease-spring-layout)] motion-reduce:transition-none',
                                state.checked
                                    ? 'translate-x-[calc(var(--spacing)*5-var(--size-hairline)*2)] rtl:-translate-x-[calc(var(--spacing)*5-var(--size-hairline)*2)] [--mielui-glow-ring:color-mix(in_srgb,var(--color-on-primary)_40%,transparent)]'
                                    : 'translate-x-0'
                            )}
                        ></span>
                    {/snippet}
                </SwitchThumb>
            </button>
        {/snippet}
    </SwitchPrimitive>

    {#if label || description}
        <label
            for={metadata.controlId}
            class={cn(
                'flex min-w-0 flex-col gap-0.5 select-none',
                disabled
                    ? 'cursor-not-allowed opacity-[var(--opacity-disabled)]'
                    : 'cursor-[var(--ui-cursor-interactive)]'
            )}
        >
            {#if label}
                <span
                    id={metadata.labelId}
                    class="leading-5 [font-size:var(--font-size-label)] [font-weight:var(--font-weight-label)] [letter-spacing:var(--tracking-label)] text-foreground [font-family:var(--font-sans),sans-serif]"
                >
                    {label}
                </span>
            {/if}
            {#if description}
                <span
                    id={metadata.descriptionId}
                    class="leading-body [font-size:var(--font-size-body)] [font-weight:var(--font-weight-body)] [letter-spacing:var(--tracking-body)] text-foreground-muted"
                >
                    {description}
                </span>
            {/if}
        </label>
    {/if}
</div>
