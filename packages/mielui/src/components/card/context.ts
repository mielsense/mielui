import { createContext } from '@mielui/svelte/utils';
import type { Snippet } from 'svelte';
import type { CardFooterProps, CardProps } from '.';

export type CardFooterSlot = {
    children?: Snippet;
    className?: string;
    rest: Omit<CardFooterProps, 'children' | 'class'>;
};

export type CardContext = {
    variant: NonNullable<CardProps['variant']>;
    footerSlot: CardFooterSlot | undefined;
};

const { set: setCardContext, find: findCardContext } = createContext<CardContext>('card');

export { findCardContext, setCardContext };
