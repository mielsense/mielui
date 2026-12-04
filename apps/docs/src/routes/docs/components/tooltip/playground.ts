import {
    attributes,
    changed,
    content,
    type PlaygroundValues,
    select,
    text,
    toggle
} from '#lib/components/docs/playground.js';

export const controls = {
    placement: select('Placement', ['top', 'right', 'bottom', 'left'], 'top'),
    glass: toggle('Glass surface', 'Appearance'),
    label: text('Label', 'Synced just now', 'Content'),
    rich: toggle('Rich content', 'Content'),
    showOnClick: toggle('Show on click', 'Behavior')
};

export function code(values: PlaygroundValues<typeof controls>): string {
    const root = attributes({
        placement: changed(values.placement, 'top')
    });
    const trigger = attributes({
        variant: 'outline',
        showOnClick: values.showOnClick
    });
    const panel = attributes({
        rich: values.rich,
        surface: values.glass && 'glass'
    });
    const body = values.rich
        ? `
        <span class="flex items-center gap-2">
            <span aria-hidden="true" class="size-1.5 rounded-full bg-success"></span>
            ${content(values.label)}
        </span>
    `
        : content(values.label);

    return `<script lang="ts">
    import * as Tooltip from '@mielui/svelte/components/tooltip';
</script>

<Tooltip.Root${root}>
    <Tooltip.Trigger${trigger}>Sync status</Tooltip.Trigger>
    <Tooltip.Content${panel}>${body}</Tooltip.Content>
</Tooltip.Root>`;
}
