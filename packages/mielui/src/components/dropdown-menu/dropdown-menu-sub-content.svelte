<script lang="ts">
    import { cn, dynamicWidth, travelingHighlight } from '@mielui/svelte/utils';
    import { MenuSubContent } from '@ui-sdk/svelte/menu';
    import { menuListClasses, menuPanelClasses, overlaySurface } from '../_internal/surface';
    import type { DropdownMenuSubContentProps } from '.';

    let {
        children,
        class: className,
        surface,
        dynamic = false,
        ...rest
    }: DropdownMenuSubContentProps = $props();
</script>

<MenuSubContent
    {...rest}
    sideOffset={4}
    collisionPadding={8}
    data-ui="dropdown-menu-sub-content"
    data-surface={surface}
    class={cn(
        className,
        overlaySurface(surface),
        menuPanelClasses
    )}
>
    <div {@attach travelingHighlight()} {@attach dynamic && dynamicWidth()} class={menuListClasses}>
        {@render children?.()}
    </div>
</MenuSubContent>
