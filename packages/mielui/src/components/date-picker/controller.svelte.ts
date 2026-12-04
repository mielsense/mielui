import { datePattern } from '@ui-sdk/core/date';
import type { DatePickerContext, DatePickerField, DatePickerLabels } from './context';

export type ControllerOptions = {
    readonly id: string;
    readonly labels: DatePickerLabels | undefined;
    readonly locale: string;
    readonly disabled: boolean;
};

export function createDatePickerController(options: ControllerOptions) {
    let start = $state<DatePickerField>();
    let end = $state<DatePickerField>();

    const context: DatePickerContext = {
        get labels() {
            return options.labels ?? {};
        },
        get placeholder() {
            return datePattern(options.locale).placeholder.toLowerCase();
        },
        get disabled() {
            return options.disabled;
        },
        get labelFor() {
            return start?.id ?? `${options.id}-start`;
        },
        inputId(type) {
            return `${options.id}-${type}`;
        },
        setField(type, next) {
            if (type === 'end') {
                end = next;
            } else {
                start = next;
            }
        }
    };

    return {
        context,
        get start() {
            return start;
        },
        get end() {
            return end;
        }
    };
}
