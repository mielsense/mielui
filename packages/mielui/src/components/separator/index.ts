import type { HTMLAttributes } from 'svelte/elements';
import Separator from './separator.svelte';

export type SeparatorProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    /** Direction of the line. */
    orientation?: 'horizontal' | 'vertical';
    /** Hides the line from assistive technology when it is purely visual. */
    decorative?: boolean;
    /** Bindable reference to the DOM element. */
    element?: HTMLDivElement | null;
};

export { Separator };
export default Separator;
