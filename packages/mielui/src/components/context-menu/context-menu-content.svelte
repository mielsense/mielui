<script lang="ts">
    import { cn, travelingHighlight } from '@mielui/svelte/utils';
    import { MenuContent } from '@ui-sdk/svelte/menu';
    import { menuListClasses, menuPanelClasses, overlaySurface } from '../_internal/surface';
    import type { ContextMenuContentProps as Props } from '.';

    let { children, class: className, surface, ...rest }: Props = $props();
</script>

<MenuContent
    {...rest}
    side="right"
    sideOffset={4}
    collisionPadding={8}
    align="start"
    data-ui="context-menu-content"
    data-surface={surface}
    class={cn(
        className,
        overlaySurface(surface),
        menuPanelClasses
    )}
>
    <div {@attach travelingHighlight()} class={menuListClasses}>
        {@render children?.()}
    </div>
</MenuContent>
