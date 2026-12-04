import { cn } from '@mielui/svelte/utils';
import { button } from '../../components/button/variants';
import type { ToolbarRootProps } from './index';

const depth =
    'bg-secondary bg-[image:var(--mielui-toolbar-face)] text-foreground-muted shadow-[var(--mielui-toolbar-raised)] hover:text-foreground active:bg-background active:bg-none active:shadow-[var(--mielui-toolbar-pressed)] data-pressed:bg-background data-pressed:bg-none data-pressed:text-foreground data-pressed:shadow-[var(--mielui-toolbar-pressed)] focus-visible:shadow-[var(--focus-ring),var(--mielui-toolbar-raised)] data-pressed:focus-visible:shadow-[var(--focus-ring),var(--mielui-toolbar-pressed)]';
const depthPressed =
    'bg-background bg-none text-foreground shadow-[var(--mielui-toolbar-pressed)] focus-visible:shadow-[var(--focus-ring),var(--mielui-toolbar-pressed)]';
const flat =
    'relative z-[1] text-foreground-muted hover:text-foreground data-pressed:text-foreground';
const selected =
    'mielui-glow mielui-glow-neutral text-foreground shadow-[var(--mielui-glow-shadow)] focus-visible:shadow-[var(--focus-ring),var(--mielui-glow-shadow)]';

function toolbarControlClass(variant: ToolbarRootProps['variant'], on = false) {
    if (variant === 'depth') {
        return on ? `${depth} ${depthPressed}` : depth;
    }

    return on ? `${flat} ${selected}` : flat;
}

export function toolbarActionClass(
    className: Parameters<typeof cn>[number],
    variant: ToolbarRootProps['variant'],
    on: boolean
) {
    return cn(
        className,
        toolbarControlClass(variant, on),
        button({
            variant: 'quiet',
            size: 'sm'
        })
    );
}
