import { persistentLayer } from '../../components/_internal/overlay/persistent-layer';
import { observeThemeChanges } from '../../components/_internal/theme-changes';
import { closePopover, type NotchContext, openPopover } from './context';

type SatelliteOptions = {
    readonly context: NotchContext;
    readonly host: HTMLElement | null;
    readonly instant: boolean;
};

/** Popover visibility and lifecycle for the parts that float beside the notch. */
export function createNotchSatellite(options: SatelliteOptions) {
    const context = options.context;
    let ready = $state(false);
    let shown = $state(false);

    function finishExit() {
        if (!context.open && options.host) {
            closePopover(options.host);
            shown = false;
        }
    }

    /**
     * Registers the mounted host with the notch and reruns `measure` when the theme changes.
     * Call once the host has mounted.
     */
    function observe(node: HTMLElement, measure: () => void, action = false) {
        const unregister = context.register(node, action);
        const releaseLayer = persistentLayer(node);

        measure();
        const stopThemeChanges = observeThemeChanges(node.parentElement, measure);
        ready = true;

        return () => {
            if (node.contains(document.activeElement)) {
                context.returnFocus?.focus({ preventScroll: true });
            }
            unregister();
            releaseLayer();
            stopThemeChanges();
        };
    }

    $effect(() => {
        const host = options.host;
        if (!ready || !host) {
            return;
        }
        if (context.open) {
            host.hidden = false;
            openPopover(host);
            shown = true;
        } else if (options.instant) {
            finishExit();
        }
    });

    return {
        get shown() {
            return shown;
        },
        finishExit,
        observe
    };
}
