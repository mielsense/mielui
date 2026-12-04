<script lang="ts">
    import { cn } from '@mielui/svelte/utils';
    import type { HTMLAttributes } from 'svelte/elements';

    let { class: className, ...rest }: HTMLAttributes<HTMLSpanElement> = $props();
</script>

<span {...rest} aria-hidden="true" class={cn(className, 'mielui-caret')}></span>

<style>
    .mielui-caret {
        animation: mielui-caret calc(var(--motion-duration-panel, 200ms) * 6) steps(1, end) infinite;
    }

    @keyframes mielui-caret {
        50% {
            opacity: 0;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .mielui-caret {
            animation: none;
        }
    }
</style>
