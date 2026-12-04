import { tick, untrack } from 'svelte';
import type { SliderProps } from '.';
import { normalizeValue, valuePercent } from './range';

type ModeKey = 'range' | 'variant' | 'onValueChange' | 'onValueCommit' | 'editable' | 'parse';
type RangeProps = Extract<SliderProps, { range: true }>;
type SingleProps = Exclude<SliderProps, RangeProps>;
type SliderMode = Pick<SingleProps, ModeKey> | Pick<RangeProps, ModeKey>;
type SliderValue = number | [number, number];

type ControllerOptions = {
    value: SliderValue | undefined;
    readonly min: number;
    readonly max: number;
    readonly step: number;
    readonly disabled: boolean;
    readonly mode: SliderMode;
    readonly element: HTMLDivElement | undefined;
    readonly editor: HTMLInputElement | undefined;
};

export function createSliderController(options: ControllerOptions) {
    const minimum = $derived.by(() => {
        const min = options.min;

        return Number.isFinite(min) ? min : 0;
    });
    const maximum = $derived.by(() => {
        const max = options.max;

        return Math.max(minimum, Number.isFinite(max) ? max : 100);
    });
    const increment = $derived.by(() => {
        const step = options.step;

        return Number.isFinite(step) && step > 0 ? step : 1;
    });
    const unavailable = $derived(options.disabled || maximum <= minimum);
    const values = $derived.by(() => {
        const value = options.value;

        if (options.mode.range) {
            const pair = Array.isArray(value) ? value : [minimum, maximum];
            const first = normalizeValue(pair[0], minimum, maximum, increment);
            const second = normalizeValue(pair[1], minimum, maximum, increment);

            return [Math.min(first, second), Math.max(first, second)];
        }

        return [
            normalizeValue(typeof value === 'number' ? value : minimum, minimum, maximum, increment)
        ];
    });

    untrack(() => {
        if (options.value === undefined) {
            options.value = options.mode.range ? [values[0], values[1]] : values[0];
        }
    });

    const initialValue: SliderValue = untrack(() => {
        return options.mode.range ? [values[0], values[1]] : values[0];
    });

    let activeThumb = $state(0);
    let editing = $state(false);

    const field = $derived.by(() => {
        const mode = options.mode;

        return !mode.range && mode.variant === 'field';
    });
    const fieldFill = $derived(valuePercent(values[0], minimum, maximum) / 100);
    const canEdit = $derived(field && options.mode.editable === true && !unavailable);
    const current = $derived<SliderValue>(options.mode.range ? [values[0], values[1]] : values[0]);

    function pairOf(next: number | number[]): [number, number] {
        const list = Array.isArray(next) ? next : [next];

        return [list[0] ?? minimum, list[1] ?? list[0] ?? maximum];
    }

    function update(next: number | number[]) {
        const mode = options.mode;

        if (mode.range) {
            const pair = pairOf(next);

            options.value = pair;
            mode.onValueChange?.(pair);

            return;
        }

        const single = Array.isArray(next) ? next[0] : next;

        options.value = single;
        mode.onValueChange?.(single);
    }

    function commit(next: number | number[]) {
        const mode = options.mode;

        if (mode.range) {
            mode.onValueCommit?.(pairOf(next));

            return;
        }

        mode.onValueCommit?.(Array.isArray(next) ? next[0] : next);
    }

    function focusThumb() {
        void tick().then(() => {
            options.element
                ?.querySelector<HTMLInputElement>('[data-ui="slider-thumb"] input')
                ?.focus({ preventScroll: true });
        });
    }

    function beginEdit() {
        if (canEdit) {
            editing = true;
        }
    }

    function parseTyped(text: string) {
        const mode = options.mode;

        if (!mode.range && mode.parse) {
            return mode.parse(text);
        }

        const match = text.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i);

        return match ? Number(match[0]) : null;
    }

    function commitEdit(text: string) {
        if (!editing) {
            return;
        }

        editing = false;
        focusThumb();

        const parsed = parseTyped(text);

        if (parsed === null || !Number.isFinite(parsed)) {
            return;
        }

        const normalized = normalizeValue(parsed, minimum, maximum, increment);

        if (normalized === values[0]) {
            return;
        }

        update(normalized);
        commit(normalized);
    }

    function cancelEdit() {
        if (!editing) {
            return;
        }

        editing = false;
        focusThumb();
    }

    function handleKeydown(event: KeyboardEvent) {
        const target = event.target instanceof HTMLElement ? event.target : null;

        if (
            canEdit &&
            !editing &&
            event.key === 'Enter' &&
            target?.closest('[data-ui="slider-thumb"]')
        ) {
            event.preventDefault();
            beginEdit();
        }
    }

    $effect(() => {
        if (editing) {
            const editor = options.editor;

            editor?.focus({ preventScroll: true });
            editor?.select();
        }
    });

    return {
        get minimum() {
            return minimum;
        },
        get maximum() {
            return maximum;
        },
        get increment() {
            return increment;
        },
        get unavailable() {
            return unavailable;
        },
        get values() {
            return values;
        },
        get current() {
            return current;
        },
        get initialValue() {
            return initialValue;
        },
        get field() {
            return field;
        },
        get fieldFill() {
            return fieldFill;
        },
        get canEdit() {
            return canEdit;
        },
        get editing() {
            return editing;
        },
        get activeThumb() {
            return activeThumb;
        },
        set activeThumb(index: number) {
            activeThumb = index;
        },
        update,
        commit,
        beginEdit,
        commitEdit,
        cancelEdit,
        handleKeydown
    };
}
