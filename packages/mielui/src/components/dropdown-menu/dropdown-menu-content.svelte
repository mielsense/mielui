<script lang="ts">
    import { cn, dynamicWidth, travelingHighlight } from '@mielui/svelte/utils';
    import { MenuContent } from '@ui-sdk/svelte/menu';
    import { menuListClasses, menuPanelClasses, overlaySurface } from '../_internal/surface';
    import type { DropdownMenuContentProps } from '.';
    import { getDropdownMenuContext } from './context';

    let {
        children,
        class: className,
        surface,
        dynamic = false,
        allowClickOutside = true,
        focusTrap = false,
        lockScroll = false,
        refElement,
        ...rest
    }: DropdownMenuContentProps = $props();

    const menu = getDropdownMenuContext();
    menu.content = {
        get allowClickOutside() {
            return allowClickOutside;
        },
        get focusTrap() {
            return focusTrap;
        },
        get lockScroll() {
            return lockScroll;
        }
    };
</script>

<MenuContent
    {...rest}
    side={refElement ? 'right' : 'bottom'}
    align="start"
    sideOffset={4}
    collisionPadding={8}
    anchor={refElement}
    data-ui="dropdown-menu-content"
    data-surface={surface}
    class={cn(
        className,
        overlaySurface(surface),
        'min-w-[max(calc(var(--spacing)*48),var(--anchor-width,0px))]',
        menuPanelClasses
    )}
>
    <div {@attach travelingHighlight()} {@attach dynamic && dynamicWidth()} class={menuListClasses}>
        {@render children?.()}
    </div>
</MenuContent>
