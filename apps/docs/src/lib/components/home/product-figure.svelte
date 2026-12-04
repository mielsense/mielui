<script lang="ts">
    import CodingAgent from '#lib/components/demos/coding-agent.svelte';
    import { mesh } from '#lib/components/shell/look.js';
</script>

<!--
    @component
    The landing page's product shot: the live coding-agent demo on a grainy mesh.
-->

<figure class="m-0 mx-auto w-full max-w-[1040px] px-4">
    <div
        class="grain rounded-[10px] px-3 pt-9 pb-3 sm:px-[6%] sm:pt-14 sm:pb-12"
        style:background={mesh.ember}
    >
        <span
            aria-hidden="true"
            class="absolute top-0 left-1/2 h-3.5 w-[88px] -translate-x-1/2 rounded-b-lg bg-background"
        ></span>
        <div class="mielui-inset-frame">
            <div
                class="mielui-inset-surface @container h-[min(600px,78svh)] min-h-[460px] w-full min-w-0 overflow-hidden [&_:is([data-ui=scroll-area-viewport],[data-ui=conversation-content])]:overscroll-auto"
            >
                <CodingAgent />
            </div>
        </div>
    </div>
    <figcaption class="sr-only">
        A coding-agent screen built from Mielui components: threads, a transcript with a diff,
        checks, and a composer.
    </figcaption>
</figure>
