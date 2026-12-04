import type { HTMLButtonAttributes } from 'svelte/elements';
import type { ButtonProps } from '../button';

/**
 * Button props for parts that always render a `<button>`, such as menu rows and options.
 * These parts drop `href` at runtime, so the type does not offer it.
 */
export type ButtonOnlyProps = Omit<Extract<ButtonProps, { href?: undefined }>, 'href'>;

/**
 * Button props for a trigger that ui-sdk wires to its popup. ui-sdk assigns the trigger's `id`
 * for the popup's ARIA references, so the trigger does not take one.
 */
export type TriggerButtonProps = ButtonProps extends infer Props
    ? Props extends unknown
        ? Omit<Props, 'id'>
        : never
    : never;

/**
 * Button props for menu rows. Rows always render with the menu row styles, so the Button
 * appearance props do not apply.
 */
export type MenuRowButtonProps = Omit<ButtonOnlyProps, 'variant' | 'size' | 'unstyled'>;

function isButtonEvent<TEvent extends Event>(
    event: TEvent
): event is TEvent & { currentTarget: EventTarget & HTMLButtonElement } {
    return event.currentTarget instanceof HTMLButtonElement;
}

export function buttonAttributes(attributes: HTMLButtonAttributes) {
    const { disabled, onclick, onkeydown, ...rest } = attributes;

    return {
        ...rest,
        href: undefined,
        disabled: disabled ?? undefined,
        onclick: onclick
            ? (event: MouseEvent) => {
                  if (isButtonEvent(event)) {
                      onclick(event);
                  }
              }
            : undefined,
        onkeydown: onkeydown
            ? (event: KeyboardEvent) => {
                  if (isButtonEvent(event)) {
                      onkeydown(event);
                  }
              }
            : undefined
    };
}
