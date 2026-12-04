import { createContext } from '@mielui/svelte/utils';
import type { ColorPickerLabels } from '.';
import type { createColorPickerController } from './controller.svelte';

export type ColorOption = {
    label: string;
    value: string;
};

export type ColorFormat = 'hsl' | 'rgb' | 'hsv';

/** Shared between ColorPicker.Root, .Trigger, and .Content. Root owns the
 * value/options and exposes `apply` so Trigger/Content can commit a new hex. */
export type ColorPickerContext = {
    readonly labelId: string;
    readonly label: string | undefined;
    readonly labels: ColorPickerLabels | undefined;
    readonly value: string;
    readonly options: ColorOption[];
    readonly format: ColorFormat;
    apply: (hex: string) => void;
};

export type ColorPickerController = ReturnType<typeof createColorPickerController>;

const { set: setColorPickerContext, get: getColorPickerContext } =
    createContext<ColorPickerContext>('color-picker');

const { set: setColorPickerController, get: getColorPickerController } =
    createContext<ColorPickerController>('color-picker-controller');

export {
    getColorPickerContext,
    getColorPickerController,
    setColorPickerContext,
    setColorPickerController
};
