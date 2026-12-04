<script lang="ts">
    import * as ColorPicker from '@mielui/svelte/components/color-picker';

    let {
        onelement
    }: {
        onelement?: (element: HTMLButtonElement | HTMLAnchorElement | undefined) => void;
    } = $props();

    let element = $state<HTMLButtonElement | HTMLAnchorElement>();

    $effect(() => {
        onelement?.(element);
    });
</script>

<ColorPicker.Root value="#ff0000" label="Accent">
    <ColorPicker.Trigger
        bind:element
        name="accent"
        size="sm"
        disabled
        data-testid="accent"
        class="custom-trigger"
    />
    <ColorPicker.Content />
</ColorPicker.Root>
