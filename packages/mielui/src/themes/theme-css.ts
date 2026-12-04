import {
    DEFAULT_THEME,
    type Density,
    type MotionFeel,
    type NeutralTemp,
    type RadiusScale,
    type Theme,
    type ThemeChrome,
    type ThemeFoundationPalette,
    type ThemeTypography
} from './theme-contract';
import { parseTheme } from './theme-parse';

type RadiusSet = {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    plate: string;
    control: string;
};

/** Plates take `plate`, floating panels `xl`, and everything pressable takes `control`. */
const RADII: Record<RadiusScale, RadiusSet> = {
    sharp: {
        sm: '2px',
        md: '4px',
        lg: '6px',
        xl: '8px',
        plate: '10px',
        control: '4px'
    },
    default: {
        sm: '10px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        plate: '28px',
        control: '14px'
    },
    rounded: {
        sm: '10px',
        md: '14px',
        lg: '18px',
        xl: '22px',
        plate: '30px',
        control: '9999px'
    }
};

const DENSITY_UNIT: Record<Density, string> = {
    compact: '3.2px',
    default: '3.6px',
    comfortable: '4px'
};

type MotionSet = {
    hover: string;
    menu: string;
    panel: string;
    sheet: string;
    overlay: string;
    toastIn: string;
    toastOut: string;
};

const MOTION: Record<MotionFeel, MotionSet> = {
    none: {
        hover: '0ms',
        menu: '0ms',
        panel: '0ms',
        sheet: '0ms',
        overlay: '0ms',
        toastIn: '0ms',
        toastOut: '0ms'
    },
    subtle: {
        hover: '110ms',
        menu: '40ms',
        panel: '150ms',
        sheet: '300ms',
        overlay: '110ms',
        toastIn: '280ms',
        toastOut: '140ms'
    },
    default: {
        hover: '150ms',
        menu: '60ms',
        panel: '200ms',
        sheet: '420ms',
        overlay: '150ms',
        toastIn: '300ms',
        toastOut: '180ms'
    },
    expressive: {
        hover: '200ms',
        menu: '120ms',
        panel: '280ms',
        sheet: '520ms',
        overlay: '200ms',
        toastIn: '480ms',
        toastOut: '240ms'
    }
};

/** Matches `:root:not(.dark)` in specificity, so dark overrides beat ui.css's own `.dark` rule even when it loads later. */
const DARK = '.dark.dark';

const NEUTRAL_STEPS = [0, 10, 50, 100, 150, 300, 500, 900] as const;
type NeutralRamp = Record<(typeof NEUTRAL_STEPS)[number], string>;

/**
 * Immutable source values keep generated declarations acyclic in every mode.
 * Step 0 is the plate and step 10 is the stage in every ramp. The plate is white
 * on a tinted stage in light mode and the darkest surface in dark mode.
 * Tints stay faint: a strong hue at low lightness reads as brown or navy.
 */
const NEUTRALS: Record<NeutralTemp, { light: NeutralRamp; dark: NeutralRamp }> = {
    warm: {
        light: {
            0: 'hsl(0 0% 100%)',
            10: 'hsl(48 12% 96.5%)',
            50: 'hsl(48 9% 94.5%)',
            100: 'hsl(48 8% 91.5%)',
            150: 'hsl(48 6% 89%)',
            300: 'hsl(48 5% 81%)',
            500: 'hsl(48 3% 42%)',
            900: 'hsl(48 6% 15%)'
        },
        dark: {
            0: 'hsl(40 3% 5.5%)',
            10: 'hsl(40 4% 8.5%)',
            50: 'hsl(40 3% 10.5%)',
            100: 'hsl(40 3% 14%)',
            150: 'hsl(40 3% 16.5%)',
            300: 'hsl(40 3% 23.5%)',
            500: 'hsl(40 3% 60%)',
            900: 'hsl(40 6% 93%)'
        }
    },
    /** The default ramp: an olive-tinted stage that turns green-black in dark mode. */
    moss: {
        light: {
            0: '#ffffff',
            10: '#f3f2ec',
            50: '#eeede6',
            100: '#e6e5dd',
            150: '#dfded5',
            300: '#cbcac0',
            500: '#646b60',
            900: '#161814'
        },
        dark: {
            0: '#0b0d0a',
            10: '#10120f',
            50: '#151714',
            100: '#1c1f1a',
            150: '#222520',
            300: '#333730',
            500: '#858d80',
            900: '#ececea'
        }
    },
    /** One ink on a grey stage, with a white plate above it. */
    true: {
        light: {
            0: '#ffffff',
            10: '#f6f6f6',
            50: '#f1f1f1',
            100: '#e9e9e9',
            150: '#e3e3e3',
            300: '#cfcfcf',
            500: '#6d6d6d',
            900: '#292929'
        },
        dark: {
            0: '#131313',
            10: '#1a1a1a',
            50: '#1e1e1e',
            100: '#262626',
            150: '#2c2c2c',
            300: '#3d3d3d',
            500: '#969696',
            900: '#ededed'
        }
    },
    cool: {
        light: {
            0: 'hsl(220 20% 100%)',
            10: 'hsl(220 16% 96.5%)',
            50: 'hsl(220 14% 94.5%)',
            100: 'hsl(220 13% 91.5%)',
            150: 'hsl(220 12% 89%)',
            300: 'hsl(220 10% 81%)',
            500: 'hsl(220 8% 42%)',
            900: 'hsl(220 12% 14%)'
        },
        dark: {
            0: 'hsl(220 7% 5.5%)',
            10: 'hsl(220 9% 8.5%)',
            50: 'hsl(220 7% 10.5%)',
            100: 'hsl(220 7% 14%)',
            150: 'hsl(220 7% 16.5%)',
            300: 'hsl(220 7% 23.5%)',
            500: 'hsl(220 6% 62%)',
            900: 'hsl(220 10% 93%)'
        }
    }
};

/** How far each motion feel stretches the spring, pop, flick, and item durations. */
const MOTION_SCALE: Record<MotionFeel, number> = {
    none: 0,
    subtle: 0.75,
    default: 1,
    expressive: 1.25
};

const SPRING_DURATIONS = {
    '--motion-duration-spring': 280,
    '--motion-duration-pop': 400,
    '--motion-duration-flick': 240,
    '--motion-duration-item': 110,
    '--motion-duration-panel-in': 220,
    '--motion-duration-modal-in': 400
} as const;

function springDeclarations(feel: MotionFeel): string[] {
    const scale = MOTION_SCALE[feel];

    return Object.entries(SPRING_DURATIONS).map(([token, milliseconds]) => {
        return `${token}: ${Math.round(milliseconds * scale)}ms;`;
    });
}

function block(selector: string, declarations: string[]): string {
    return `${selector} {\n${declarations.map((declaration) => `\t${declaration}`).join('\n')}\n}\n`;
}

function neutralDeclarations(ramp: NeutralRamp) {
    return NEUTRAL_STEPS.map((step) => `--mielui-neutral-${step}: ${ramp[step]};`);
}

function brandDeclarations(brand: string, mode: 'light' | 'dark') {
    const isDefault = brand.toLowerCase() === DEFAULT_THEME.brand;
    return [
        `--color-primary: ${brand};`,
        `--color-primary-hover: color-mix(in srgb, ${brand} ${isDefault ? '88%, white' : '78%, black'});`,
        `--color-on-primary: ${isDefault ? '#21151e' : '#ffffff'};`,
        `--color-ring: color-mix(in srgb, ${brand} 50%, transparent);`,
        `--mielui-blue-500: ${brand};`,
        `--mielui-blue-50: color-mix(in srgb, ${brand} 12%, ${mode === 'light' ? 'white' : 'black'});`
    ];
}

/** Scales a `Nms` motion token (keeps `0ms` as-is). */
function scaleMotionMs(value: string, factor: number): string {
    const n = Number.parseFloat(value);
    if (!Number.isFinite(n) || n === 0) {
        return value;
    }
    return `${Math.round(n * factor)}ms`;
}

const FOUNDATION_TOKEN_MAP = {
    base: ['--color-card', '--color-panel'],
    border: ['--color-border', '--color-input'],
    background: ['--color-background'],
    secondary: ['--color-secondary'],
    foreground: ['--color-foreground'],
    foregroundMuted: ['--color-foreground-muted'],
    onPrimary: ['--color-on-primary'],
    buttonForeground: ['--color-button-foreground']
} as const;

type FoundationPaletteKey = keyof typeof FOUNDATION_TOKEN_MAP;

function foundationDeclarations(palette: ThemeFoundationPalette): string[] {
    const declarations: string[] = [];
    const keys = Object.keys(FOUNDATION_TOKEN_MAP).sort() as FoundationPaletteKey[];
    for (const key of keys) {
        const value = palette[key];
        if (typeof value !== 'string' || value.trim() === '') {
            continue;
        }
        for (const token of FOUNDATION_TOKEN_MAP[key]) {
            declarations.push(`${token}: ${value.trim()};`);
        }
    }
    return declarations;
}

function tokenMapDeclarations(map: Record<string, string> | undefined): string[] {
    if (!map) {
        return [];
    }
    return Object.keys(map)
        .sort()
        .map((name) => `${name}: ${map[name].trim()};`);
}

function typographyDeclarations(typography: ThemeTypography | undefined): string[] {
    if (!typography) {
        return [];
    }
    const declarations: string[] = [];
    if (typeof typography.headerSize === 'number') {
        declarations.push(`--font-size-header: ${typography.headerSize}px;`);
    }
    if (typeof typography.headerWeight === 'string') {
        declarations.push(`--font-weight-header: ${typography.headerWeight};`);
    }
    const roles = typography.roleWeights;
    if (roles) {
        const roleKeys = ['body', 'label', 'button', 'badge', 'description'] as const;
        for (const role of roleKeys) {
            const weight = roles[role];
            if (typeof weight === 'string') {
                declarations.push(`--font-weight-${role}: ${weight};`);
            }
        }
    }
    return declarations;
}

function elevationDeclarations(mode: 'light' | 'dark'): string[] {
    return mode === 'light'
        ? [
              '--elevation-control-edge: inset 0 1px 0 0 rgb(255 255 255 / calc(0.7 * var(--mielui-edge-highlight))), inset 0 -1px 0 0 rgb(0 0 0 / 0.05);',
              '--mielui-toolbar-face: linear-gradient(to bottom, rgb(255 255 255 / calc(0.045 * var(--mielui-edge-highlight))), rgb(0 0 0 / 0.04));',
              '--mielui-toolbar-raised: var(--elevation-control-edge), inset 0 0 0 var(--border-size) var(--color-border), 0 1px 0 var(--color-border), 0 2px 2px rgb(0 0 0 / 0.08);',
              '--mielui-toolbar-pressed: inset 0 0 0 var(--border-size) var(--color-border), inset 0 1px 2px rgb(0 0 0 / 0.1);',
              '--elevation-surface-edge: inset 0 1px 0 0 rgb(255 255 255 / 0);',
              '--elevation-1: 0 1px 2px rgb(0 0 0 / 0.06);',
              '--elevation-float: 0 1px 2px rgb(0 0 0 / 0.08), 0 8px 24px rgb(0 0 0 / 0.08);',
              '--elevation-modal: 0 1px 2px rgb(0 0 0 / 0.08), 0 16px 48px -8px rgb(0 0 0 / 0.16);',
              '--elevation-control: inset 0 0 0 var(--border-size) var(--color-input);',
              '--elevation-button-outline: inset 0 0 0 var(--border-size) var(--color-input), inset 0 1px 0 0 rgb(255 255 255 / calc(0.9 * var(--mielui-edge-highlight))), 0 1px 2px rgb(0 0 0 / 0.05);'
          ]
        : [
              '--elevation-control-edge: inset 0 1px 0 0 rgb(255 255 255 / calc(0.14 * var(--mielui-edge-highlight))), inset 0 -1px 0 0 rgb(0 0 0 / 0.2);',
              '--mielui-toolbar-face: linear-gradient(to bottom, rgb(255 255 255 / calc(0.045 * var(--mielui-edge-highlight))), rgb(0 0 0 / 0.04));',
              '--mielui-toolbar-raised: inset 0 1px 0 rgb(255 255 255 / calc(0.18 * var(--mielui-edge-highlight))), inset 0 -1px 0 rgb(0 0 0 / 0.2), 0 0 0 var(--border-size) rgb(0 0 0 / 0.6), 0 1px 0 1px rgb(0 0 0 / 0.45), 0 2px 3px rgb(0 0 0 / 0.2);',
              '--mielui-toolbar-pressed: inset 0 0 0 var(--border-size) rgb(0 0 0 / 0.35), inset 0 1px 2px rgb(0 0 0 / 0.3);',
              '--elevation-surface-edge: inset 0 1px 0 0 rgb(255 255 255 / calc(0.08 * var(--mielui-edge-highlight)));',
              '--elevation-1: var(--elevation-surface-edge), 0 1px 2px rgb(0 0 0 / 0.3);',
              '--elevation-float: var(--elevation-surface-edge), 0 1px 2px rgb(0 0 0 / 0.4), 0 12px 32px rgb(0 0 0 / 0.45);',
              '--elevation-modal: var(--elevation-surface-edge), 0 1px 2px rgb(0 0 0 / 0.4), 0 24px 56px -8px rgb(0 0 0 / 0.6);',
              '--elevation-control: inset 0 0 0 var(--border-size) var(--color-input);',
              '--elevation-button-outline: inset 0 0 0 var(--border-size) var(--color-input), inset 0 1px 0 0 rgb(255 255 255 / calc(0.1 * var(--mielui-edge-highlight))), 0 1px 2px rgb(0 0 0 / 0.3);'
          ];
}

function chromeBlocks(chrome: ThemeChrome): string {
    const masterShadows = chrome.shadows !== false;
    const surfaceShadows = masterShadows && chrome.surfaceShadows !== false;
    const controlShadows = masterShadows && chrome.controlShadows !== false;
    const dialogShadows = masterShadows && chrome.dialogShadows !== false;
    const elevationOff: string[] = [];
    if (!surfaceShadows) {
        elevationOff.push(
            '--elevation-1: 0 0 0 0 transparent;',
            '--elevation-float: 0 0 0 0 transparent;'
        );
    }
    if (!dialogShadows) {
        elevationOff.push('--elevation-modal: 0 0 0 0 transparent;');
    }
    if (!controlShadows) {
        elevationOff.push(
            '--mielui-toolbar-face: none;',
            '--mielui-toolbar-raised: inset 0 0 0 var(--border-size) var(--color-border);',
            '--mielui-toolbar-pressed: inset 0 0 0 var(--border-size) var(--color-border);',
            '--elevation-control-edge: 0 0 0 0 transparent;',
            '--elevation-control: inset 0 0 0 var(--border-size) var(--color-input);',
            '--elevation-button-outline: inset 0 0 0 var(--border-size) var(--color-input);'
        );
    }
    const shared = [`--ui-cursor-interactive: ${chrome.interactiveCursor ?? 'default'};`];
    if (chrome.travelingHighlight === false) {
        shared.push('--mielui-traveling-highlight: none;');
    }
    const withElevations = (declarations: string[]) =>
        elevationOff.length > 0 ? [...declarations, ...elevationOff] : declarations;
    const light = withElevations([
        `--color-primary-stroke: ${
            chrome.primaryStroke ? 'color-mix(in srgb, black 14%, transparent)' : 'transparent'
        };`,
        ...shared
    ]);
    const dark = withElevations([
        `--color-primary-stroke: ${
            chrome.primaryStroke ? 'color-mix(in srgb, white 24%, transparent)' : 'transparent'
        };`,
        ...shared
    ]);
    return block(':root:not(.dark)', light) + block(DARK, dark);
}

/** Generates complete, acyclic overrides for every public theme axis. */
export function themeToCss(themeInput: Theme): string {
    const theme = parseTheme(themeInput);
    const radius = RADII[theme.radius];
    const motion = MOTION[theme.motion];
    const chrome = { ...DEFAULT_THEME.chrome, ...theme.chrome };
    const shared = [
        '--chart-1: #b8a1f2;',
        '--chart-2: #f49d9d;',
        '--chart-3: #8bc7f5;',
        '--chart-4: #8ed8b0;',
        '--chart-5: #f2d77d;',
        `--mielui-edge-highlight: ${chrome.edgeHighlight ?? 0};`,
        ...tokenMapDeclarations(DEFAULT_THEME.tokens?.shared),
        `--font-sans: ${theme.fontSans};`,
        `--font-mono: ${theme.fontMono};`,
        `--font-header: ${theme.fontHeader};`,
        `--radius-sm: ${radius.sm};`,
        `--radius-md: ${radius.md};`,
        `--radius-lg: ${radius.lg};`,
        `--radius-xl: ${radius.xl};`,
        `--radius-2xl: ${radius.plate};`,
        `--radius-control: ${radius.control};`,
        `--mielui-space-unit: ${DENSITY_UNIT[theme.density]};`,
        `--motion-duration-hover: ${motion.hover};`,
        `--motion-duration-menu: ${motion.menu};`,
        `--motion-duration-panel: ${motion.panel};`,
        `--motion-duration-sheet: ${motion.sheet};`,
        `--motion-duration-sheet-out: ${scaleMotionMs(motion.sheet, 0.7)};`,
        `--motion-duration-overlay: ${motion.overlay};`,
        `--motion-duration-toast-in: ${motion.toastIn};`,
        `--motion-duration-toast-out: ${motion.toastOut};`,
        ...springDeclarations(theme.motion)
    ];
    if (theme.motion === 'none') {
        shared.push(
            '--motion-duration-panel-out: 0ms;',
            '--motion-duration-modal-out: 0ms;',
            '--motion-duration-press: 0ms;'
        );
    }

    let css =
        block(':root,\n.dark', shared) +
        block(':root', [
            ...brandDeclarations(theme.brand, 'light'),
            ...neutralDeclarations(NEUTRALS[theme.neutral].light),
            ...elevationDeclarations('light')
        ]) +
        block(DARK, [
            ...brandDeclarations(theme.brand, 'dark'),
            ...neutralDeclarations(NEUTRALS[theme.neutral].dark),
            ...elevationDeclarations('dark')
        ]);

    const typography = typographyDeclarations(theme.typography);
    if (typography.length > 0) {
        css += block(':root,\n.dark', typography);
    }

    if (theme.foundation?.light) {
        const declarations = foundationDeclarations(theme.foundation.light);
        if (declarations.length > 0) {
            css += block(':root:not(.dark)', declarations);
        }
    }
    if (theme.foundation?.dark) {
        const declarations = foundationDeclarations(theme.foundation.dark);
        if (declarations.length > 0) {
            css += block(DARK, declarations);
        }
    }

    if (theme.tokens?.shared) {
        const declarations = tokenMapDeclarations(theme.tokens.shared);
        if (declarations.length > 0) {
            css += block(':root,\n.dark', declarations);
        }
    }
    if (theme.tokens?.light) {
        const declarations = tokenMapDeclarations(theme.tokens.light);
        if (declarations.length > 0) {
            css += block(':root:not(.dark)', declarations);
        }
    }
    if (theme.tokens?.dark) {
        const declarations = tokenMapDeclarations(theme.tokens.dark);
        if (declarations.length > 0) {
            css += block(DARK, declarations);
        }
    }

    css += chromeBlocks(chrome);
    return css;
}
