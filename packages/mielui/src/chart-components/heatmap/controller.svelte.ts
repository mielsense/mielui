import type { HeatmapLabels, HeatmapProps } from '.';
import type { Cell, calendar } from './calendar';
import type { HeatmapContext } from './context';
import { type HeatmapMotion, watchHeatmapMotion } from './reveal';

type ControllerOptions = {
    readonly labels: HeatmapLabels | undefined;
    readonly model: ReturnType<typeof calendar>;
    readonly loading: boolean;
    readonly empty: boolean;
    readonly animation: NonNullable<HeatmapProps['animation']>;
    readonly locale: string;
    readonly onDaySelect: ((day: Cell) => void) | undefined;
};

/**
 * Hover, focus, and selection state shared by every heatmap part through context.
 * `observeMotion` keeps the theme's motion current once the root mounts.
 */
export function createHeatmapController(options: ControllerOptions) {
    let tooltipCount = $state(0);
    let hoveredElement = $state<HTMLButtonElement>();
    let focusedElement = $state<HTMLButtonElement>();
    let activeDate = $state('');
    let focusedDate = $state('');
    let motion = $state<HeatmapMotion>();

    const ready = $derived(!options.loading && !options.empty);
    const active = $derived(
        options.model.cells.find((day) => day.date === activeDate) ?? options.model.cells.at(-1)
    );

    function observeMotion(node: HTMLElement) {
        return watchHeatmapMotion(node, (next) => {
            motion = next;
        });
    }

    const context: HeatmapContext = {
        get labels() {
            return options.labels;
        },
        get loading() {
            return options.loading;
        },
        get empty() {
            return options.empty;
        },
        get ready() {
            return ready;
        },
        get tooltipCount() {
            return tooltipCount;
        },
        set tooltipCount(value) {
            tooltipCount = value;
        },
        get hoveredElement() {
            return ready && hoveredElement?.isConnected ? hoveredElement : undefined;
        },
        set hoveredElement(value) {
            hoveredElement = value;
        },
        get focusedElement() {
            return ready && focusedElement?.isConnected ? focusedElement : undefined;
        },
        set focusedElement(value) {
            focusedElement = value;
        },
        get animation() {
            return options.animation;
        },
        get motion() {
            return motion;
        },
        get model() {
            return options.model;
        },
        get active() {
            return ready ? active : undefined;
        },
        get focused() {
            return options.model.cells.some((day) => day.date === focusedDate)
                ? focusedDate
                : (options.model.cells.at(-1)?.date ?? '');
        },
        get locale() {
            return options.locale;
        },
        activate(date) {
            if (!ready) {
                return;
            }
            activeDate = date;
        },
        focus(date) {
            if (!ready) {
                return;
            }
            focusedDate = date;
            activeDate = date;
        },
        select(day) {
            if (!ready) {
                return;
            }
            activeDate = day.date;
            options.onDaySelect?.(day);
        }
    };

    return {
        context,
        observeMotion
    };
}
