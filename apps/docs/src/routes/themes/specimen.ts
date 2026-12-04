import { DEFAULT_THEME, type Theme } from '@mielui/svelte/themes/theme';

const radii = {
    sharp: '4px',
    default: '12px',
    rounded: '999px'
};

/** The first family of a font stack, without quotes. */
export function fontName(family: string) {
    return family.split(',')[0].replaceAll(/['"]/g, '').trim();
}

/** The colors and corner radius a theme card previews, for the light or dark appearance. */
export function specimen(theme: Theme, dark: boolean) {
    const foundation = dark ? theme.foundation?.dark : theme.foundation?.light;
    const accent = (dark ? theme.tokens?.dark?.['--color-primary'] : undefined) ?? theme.brand;
    const defaultBrand = theme.brand.toLowerCase() === DEFAULT_THEME.brand;

    return {
        background: foundation?.background ?? (dark ? '#10120f' : '#f3f2ec'),
        base: foundation?.base ?? (dark ? '#0b0d0a' : '#ffffff'),
        secondary: foundation?.secondary ?? (dark ? '#1c1f1a' : '#e6e5dd'),
        border: foundation?.border ?? (dark ? '#2b2c29' : '#e3e3e3'),
        foreground: foundation?.foreground ?? (dark ? '#ececea' : '#161814'),
        onBrand: foundation?.onPrimary ?? (defaultBrand ? '#21151e' : '#ffffff'),
        accent,
        swatches: [
            accent,
            foundation?.base,
            foundation?.secondary,
            foundation?.border,
            foundation?.foreground
        ].filter((color): color is string => Boolean(color)),
        radius: radii[theme.radius] ?? '10px'
    };
}
