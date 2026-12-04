import { createContext } from '@mielui/svelte/utils';

export type DatePickerLabels = {
    trigger?: string;
    content?: string;
    invalid?: string;
};

export type DatePickerField = {
    readonly id: string;
    readonly name: string | undefined;
    readonly form: string | undefined;
};

export type DatePickerContext = {
    readonly labels: DatePickerLabels;
    readonly placeholder: string;
    readonly disabled: boolean;
    readonly labelFor: string;
    inputId: (type: 'start' | 'end') => string;
    setField: (type: 'start' | 'end', field: DatePickerField | undefined) => void;
};

const { set: setDatePickerContext, get: getDatePickerContext } =
    createContext<DatePickerContext>('date-picker');

export { getDatePickerContext, setDatePickerContext };
