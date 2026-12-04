<script lang="ts">
    import { cn, pressable } from '@mielui/svelte/utils';
    import type { Snippet } from 'svelte';
    import type { ButtonProps, ButtonStatus } from '.';
    import { button } from './variants';

    let {
        variant = 'primary',
        children,
        class: className,
        size = 'md',
        element = $bindable(),
        unstyled = false,
        status,
        loading,
        labels,
        'aria-label': ariaLabel,
        'aria-disabled': ariaDisabled,
        disabled = false,
        onclick,
        onkeydown,
        tabindex,
        ...rest
    }: ButtonProps = $props();

    const statusTones: Partial<Record<ButtonStatus, string>> = {
        success:
            'bg-[color-mix(in_srgb,var(--color-success)_16%,var(--color-card))] [--mielui-glow-color:color-mix(in_srgb,var(--color-success)_16%,var(--color-card))] text-[var(--mielui-success-text)]',
        error: 'bg-[color-mix(in_srgb,var(--color-error)_16%,var(--color-card))] [--mielui-glow-color:color-mix(in_srgb,var(--color-error)_16%,var(--color-card))] text-[var(--mielui-error-text)]'
    };
    const faceClasses =
        'mielui-button-face col-start-1 row-start-1 flex items-center justify-center gap-1.5';

    const visualStatus = $derived(status ?? (loading ? 'loading' : 'idle'));
    const statusClasses = $derived(unstyled ? undefined : statusTones[visualStatus]);
    const styledClasses = $derived(
        cn(className, statusClasses, unstyled ? undefined : button({ variant, size }))
    );
    const stateful = $derived(
        status !== undefined || loading !== undefined || labels !== undefined
    );
    const pending = $derived(visualStatus === 'loading');
    const unavailable = $derived(disabled || ariaDisabled === true || ariaDisabled === 'true');
    const statusLabels = $derived({
        loading: labels?.loading ?? 'Loading…',
        success: labels?.success ?? 'Done',
        error: labels?.error ?? 'Try again'
    });
    const currentLabel = $derived(visualStatus === 'idle' ? ariaLabel : statusLabels[visualStatus]);
    const announcement = $derived(
        visualStatus === 'success' || visualStatus === 'error' ? statusLabels[visualStatus] : ''
    );
    const anchorTabindex = $derived.by(() => {
        if (unavailable) {
            return -1;
        }

        return pending ? (tabindex ?? 0) : tabindex;
    });

    function activate(
        event: MouseEvent & {
            currentTarget: EventTarget & (HTMLButtonElement | HTMLAnchorElement);
        }
    ) {
        if (pending || unavailable) {
            event.preventDefault();
            event.stopPropagation();
            return;
        }
        onclick?.(event);
    }
</script>

{#snippet loadingFace()}
    <svg
        class="mielui-button-spinner size-3"
        data-spinning={visualStatus === 'loading'}
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
    >
        <circle cx="6" cy="6" r="4.5" stroke="currentColor" stroke-width="1.5" opacity="0.22" />
        <path
            d="M10.5 6A4.5 4.5 0 0 0 6 1.5"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
        />
    </svg>
    {statusLabels.loading}
{/snippet}

{#snippet successFace()}
    <svg class="size-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path
            d="M2.6 6.3 4.9 8.6 9.4 3.6"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
        />
    </svg>
    {statusLabels.success}
{/snippet}

{#snippet errorFace()}
    <svg class="size-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path
            d="M6 2.9v3.5M6 9.05h.01"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
        />
    </svg>
    {statusLabels.error}
{/snippet}

{#snippet face(shown: ButtonStatus, body: Snippet | undefined, classes: string)}
    <span class={classes} data-active={visualStatus === shown} aria-hidden={visualStatus !== shown}>
        {@render body?.()}
    </span>
{/snippet}

{#snippet content()}
    {#if stateful}
        <span class="relative grid place-items-center">
            {@render face('idle', children, faceClasses)}
            {@render face('loading', loadingFace, `${faceClasses} text-current/75`)}
            {@render face('success', successFace, faceClasses)}
            {@render face('error', errorFace, faceClasses)}
        </span>
    {:else}
        {@render children?.()}
    {/if}
{/snippet}

{#if rest.href !== undefined}
    {@const { href, type, ...anchorRest } = rest}
    <a
        bind:this={element}
        {@attach pressable}
        href={pending || unavailable ? undefined : href}
        role={pending || unavailable ? 'link' : undefined}
        tabindex={anchorTabindex}
        {type}
        data-ui="button"
        data-variant={unstyled ? undefined : variant}
        data-size={size}
        class={cn(styledClasses, unavailable && 'cursor-not-allowed opacity-[var(--opacity-disabled)]')}
        aria-label={currentLabel}
        aria-busy={pending || undefined}
        aria-disabled={pending || unavailable || undefined}
        onclick={activate}
        onkeydown={(event) => {
            onkeydown?.(event);
            if (event.defaultPrevented) {
                return;
            }
            if ((pending || unavailable) && (event.key === 'Enter' || event.key === ' ')) {
                event.preventDefault();
                return;
            }
            if (
                (event.code === 'Space' || event.key === ' ') &&
                event.currentTarget.matches(':focus-visible')
            ) {
                event.preventDefault();
                event.currentTarget.click();
            }
        }}
        {...anchorRest}
    >
        {@render content()}
    </a>
{:else}
    {@const { type, ...buttonRest } = rest}
    <button
        bind:this={element}
        {@attach pressable}
        type={type ?? 'button'}
        data-ui="button"
        data-variant={unstyled ? undefined : variant}
        data-size={size}
        class={styledClasses}
        aria-label={currentLabel}
        aria-busy={pending || undefined}
        aria-disabled={pending || unavailable || undefined}
        onclick={activate}
        {onkeydown}
        {tabindex}
        {disabled}
        {...buttonRest}
    >
        {@render content()}
    </button>
{/if}

{#if stateful}
    <span role="status" aria-live="polite" class="sr-only">
        {announcement}
    </span>
{/if}

<style>
    .mielui-button-face {
        transition-property: opacity, translate, filter;
        transition-duration: var(--motion-duration-panel);
        transition-timing-function: var(--ease-out);
    }

    .mielui-button-face[data-active='false'] {
        pointer-events: none;
        opacity: 0;
        translate: 0 3px;
        filter: blur(3px);
    }

    .mielui-button-face[data-active='true'] {
        opacity: 1;
        translate: 0 0;
        filter: blur(0);
    }

    .mielui-button-spinner {
        animation: mielui-button-spin 850ms linear infinite;
        animation-play-state: paused;
    }

    .mielui-button-spinner[data-spinning='true'] {
        animation-play-state: running;
    }

    @keyframes mielui-button-spin {
        to {
            rotate: 360deg;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .mielui-button-face {
            transition: none;
        }

        .mielui-button-spinner {
            animation: none;
        }
    }
</style>
