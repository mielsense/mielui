<script lang="ts">
    import * as Reasoning from '@mielui/svelte/components/reasoning';
    import * as Tool from '@mielui/svelte/components/tool';

    let {
        family,
        log
    }: {
        family: 'reasoning' | 'tool';
        log: string[];
    } = $props();

    function record(event: string) {
        log.push(event);
    }
</script>

{#if family === 'reasoning'}
    <Reasoning.Root onOpenChangeComplete={(open) => record(`complete:${open}`)}>
        <Reasoning.Trigger />
        <Reasoning.Content
            onintrostart={() => record('introstart')}
            onintroend={() => record('introend')}
            onoutrostart={() => record('outrostart')}
            onoutroend={() => record('outroend')}
        >
            <p>Compared the incident timestamp with the last five deployments.</p>
        </Reasoning.Content>
    </Reasoning.Root>
{:else}
    <Tool.Root
        name="Checking deployment"
        state="complete"
        composed
        onOpenChangeComplete={(open) => record(`complete:${open}`)}
    >
        <Tool.Trigger />
        <Tool.Content
            onintrostart={() => record('introstart')}
            onintroend={() => record('introend')}
            onoutrostart={() => record('outrostart')}
            onoutroend={() => record('outroend')}
        >
            <Tool.Item name="Bash" detail="vercel inspect" />
        </Tool.Content>
    </Tool.Root>
{/if}
