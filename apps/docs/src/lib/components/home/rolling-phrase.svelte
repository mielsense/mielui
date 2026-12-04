<script lang="ts">
    import { untrack } from 'svelte';
    import { prefersReducedMotion } from 'svelte/motion';

    type Row = {
        top: number;
        height: number;
    };

    let {
        phrases
    }: {
        phrases: readonly [string, ...string[]];
    } = $props();

    const step = 1800;
    const motion =
        'duration-[calc(var(--motion-duration-pop)*1.5)] ease-[var(--ease-in-out)] motion-reduce:transition-none';
    const upcoming = ['opacity-60', 'opacity-25'];

    let index = $state(0);
    let list = $state<HTMLSpanElement>();
    let rows = $state<Row[]>([]);

    const last = $derived(phrases.length - 1);
    const shown = $derived(prefersReducedMotion.current ? last : index);
    const row = $derived(rows[shown]);
    const fade = $derived.by(() => {
        if (!row) {
            return undefined;
        }
        const bottom = row.top + row.height;

        return `linear-gradient(to bottom, #000 ${bottom}px, transparent calc(${bottom}px + 2.4lh))`;
    });

    function rowClass(position: number) {
        const offset = position - shown;
        if (offset === 0) {
            return 'text-[var(--home-accent)]';
        }
        if (offset < 0) {
            return 'text-foreground-muted opacity-0';
        }

        return ['text-foreground-muted', upcoming[offset - 1] ?? 'opacity-0'];
    }

    $effect(() => {
        if (prefersReducedMotion.current) {
            return;
        }
        const end = last;
        if (untrack(() => index) >= end) {
            return;
        }
        const timer = setInterval(() => {
            index += 1;
            if (index >= end) {
                clearInterval(timer);
            }
        }, step);

        return () => {
            clearInterval(timer);
        };
    });

    $effect(() => {
        const element = list;
        if (!element) {
            return;
        }

        const observer = new ResizeObserver(() => {
            const origin = element.getBoundingClientRect().top;

            rows = Array.from(element.children, (child) => {
                const box = child.getBoundingClientRect();

                return {
                    top: box.top - origin,
                    height: box.height
                };
            });
        });
        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    });
</script>

<!--
    @component
    The end of a headline that rolls through `phrases` once and rests on the last one.
    Screen readers and reduced motion get the last phrase only.
-->

<span
    class={['relative block h-[1lh] transition-[height]', motion]}
    style:height={row ? `${row.height}px` : undefined}
>
    <span class="sr-only">{phrases[last]}</span>
    <span
        bind:this={list}
        aria-hidden="true"
        class={[
            'pointer-events-none flex flex-col [mask-image:linear-gradient(to_bottom,#000_1lh,transparent_3.4lh)] transition-transform select-none',
            motion
        ]}
        style:transform={row ? `translateY(${-row.top}px)` : undefined}
        style:mask-image={fade}
    >
        {#each phrases as phrase, position (position)}
            <span class={['block transition-[color,opacity]', motion, rowClass(position)]}>
                {phrase}
            </span>
        {/each}
    </span>
</span>
