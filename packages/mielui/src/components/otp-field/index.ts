import type { WithElement } from '@mielui/svelte/utils';
import type { OTPInputPattern } from '@ui-sdk/svelte/otp-input';
import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import Root from './otp-field.svelte';
import Cell from './otp-field-cell.svelte';
import Group from './otp-field-group.svelte';
import Separator from './otp-field-separator.svelte';

export type OTPFieldCellState = {
    /** Position of the cell in the code, from 0. */
    index: number;
    /** Character in the cell, or null when it is empty. */
    char: string | null;
    /** Whether typing goes into this cell. */
    isActive: boolean;
    /** Whether the cell draws the caret: it is active and empty. */
    hasFakeCaret: boolean;
};

export type OTPFieldProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    'children' | 'inputmode' | 'autocomplete'
> & {
    /** The entered code. */
    value?: string;
    /** Number of characters in the code. */
    length?: number;
    /** Accepted characters: `digits`, `letters`, `alphanumeric`, or a pattern each character must match. */
    pattern?: OTPInputPattern;
    /** Keyboard that touch screens show. Defaults to numeric for digits and text otherwise. */
    inputmode?: 'numeric' | 'text' | 'decimal' | 'tel' | 'none';
    /** The input's autocomplete. */
    autocomplete?: HTMLInputElement['autocomplete'];
    /** Where the hidden input keeps its text and caret. */
    textalign?: 'left' | 'center' | 'right';
    /** Disables the field and leaves it out of form submissions. */
    disabled?: boolean;
    /** Keeps the code from changing while it stays focusable and submitted. */
    readonly?: boolean;
    /** Requires a complete code before the form submits. */
    required?: boolean;
    /** Name the code submits under. */
    name?: string;
    /** Id of a form the field belongs to when it sits outside it. */
    form?: string;
    /** Rewrites pasted text before it is checked against `pattern`. */
    pasteTransformer?: (text: string) => string;
    /** Called with the whole code on every change. */
    onValueChange?: (value: string) => void;
    /** Called with the code once every cell is filled. */
    onComplete?: (value: string) => void;
    /** Bindable reference to the root element. */
    element?: HTMLDivElement | null;
    /** Content rendered inside. */
    children?: Snippet<[{ cells: OTPFieldCellState[]; isFocused: boolean }]>;
};
export type OTPFieldCellProps = WithElement<
    Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
        /** The cell state Root's `children` snippet hands out. */
        cell: OTPFieldCellState;
    },
    HTMLDivElement
>;
export type OTPFieldGroupProps = HTMLAttributes<HTMLDivElement>;
export type OTPFieldSeparatorProps = HTMLAttributes<HTMLSpanElement>;

export { Cell, Group, Root, Separator };
