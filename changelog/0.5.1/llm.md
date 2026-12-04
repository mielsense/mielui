# Mielui 0.5.1 notes for coding agents

## Manrope replaces Inter Tight as the default sans

`ui.css` now imports `@fontsource/manrope` (weights 300, 400, 500) and sets
`--font-sans: 'Manrope', sans-serif`. `DEFAULT_THEME.fontSans` matches, and
`mielui init` installs `@fontsource/manrope` instead of `@fontsource/inter-tight`.

The package no longer depends on `@fontsource/inter-tight`. A project that sets
`--font-sans` to Inter Tight still type-checks and builds, but the text falls back
to a system font unless the project installs `@fontsource/inter-tight` itself and
imports its weight files. Do not assume Inter Tight is available.

Weight still stops at 500, so `font-semibold` and `font-bold` resolve to 500.
Build hierarchy from size and color.
