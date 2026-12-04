import { DEFAULT_THEME, type Theme } from '@mielui/svelte/themes/theme';

export function readThemeAppearance(theme: Theme) {
    const chrome = { ...DEFAULT_THEME.chrome, ...theme.chrome };
    const tokens = { ...DEFAULT_THEME.tokens?.shared, ...theme.tokens?.shared };
    const shadows = chrome.shadows !== false;

    return {
        edgeHighlight: chrome.edgeHighlight ?? 0,
        surfaceShadows: shadows && (chrome.surfaceShadows ?? false),
        controlShadows: shadows && (chrome.controlShadows ?? false),
        dialogShadows: shadows && (chrome.dialogShadows ?? true),
        glassSurfaces: tokens['--mielui-surface'] === 'glass',
        travelingHighlight: chrome.travelingHighlight !== false,
        primaryStroke: chrome.primaryStroke ?? true,
        interactiveCursor: chrome.interactiveCursor ?? 'default'
    };
}
