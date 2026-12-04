import { type AttributeValues, changed, compact, expression, quote, tag } from './code';
import { number, type PlaygroundValues, select, toggle } from './controls';

const BOOKED = ['2026-09-08', '2026-09-09', '2026-09-22'];
const WEEKENDS = { weekday: [0, 6] };
const LOCALES = ['en-US', 'en-GB', 'fr-FR', 'de-DE', 'ja-JP'] as const;

export const DEFAULT_LOCALE = 'en-US';
export const MIN_DAYS = 2;
export const MAX_DAYS = 7;

export const minDate = '2026-09-07';
export const maxDate = '2026-10-16';
export const startDate = '2026-09-17';
export const endDate = '2026-09-23';

const constraintControls = {
    bounds: toggle('Min and max dates', 'Behavior'),
    weekends: toggle('Unavailable weekends', 'Behavior'),
    unavailable: toggle('Unavailable dates', 'Behavior')
};

/** The controls of a standalone calendar. The header select sits in the toolbar. */
export const calendarControls = {
    header: select('Header', ['arrows', 'selects'], 'arrows'),
    locale: select('Locale', LOCALES, DEFAULT_LOCALE, 'Appearance'),
    weekdayFormat: select('Weekday format', ['narrow', 'short', 'long'], 'short', 'Appearance'),
    months: number('Months', 1, {
        min: 1,
        max: 2,
        step: 1,
        group: 'Appearance'
    }),
    disabled: toggle('Disabled', 'State'),
    ...constraintControls
};

/** The controls of a date picker. The surface select sits in the toolbar. */
export const pickerControls = {
    surface: select('Surface', ['theme', 'solid', 'glass'], 'theme'),
    locale: select('Locale', LOCALES, DEFAULT_LOCALE, 'Appearance'),
    label: toggle('Label', 'Content', true),
    disabled: toggle('Disabled', 'State'),
    ...constraintControls
};

export const rangeControls = {
    limit: toggle('Two to seven days', 'Behavior')
};

type CalendarValues = PlaygroundValues<typeof calendarControls>;
type ConstraintValues = PlaygroundValues<typeof constraintControls>;
type RangeValues = PlaygroundValues<typeof rangeControls>;
type PickerValues = PlaygroundValues<typeof pickerControls>;

/** The dates the constraint controls mark unavailable, in ui-sdk's matcher shape. */
export function unavailableDates(values: ConstraintValues) {
    const matchers = compact([values.weekends && WEEKENDS, ...(values.unavailable ? BOOKED : [])]);

    return matchers.length > 0 ? matchers : undefined;
}

export function calendarAttributes(values: CalendarValues): AttributeValues {
    return {
        locale: changed(values.locale, DEFAULT_LOCALE),
        weekdayFormat: changed(values.weekdayFormat, 'short'),
        months: changed(values.months, 1),
        disabled: values.disabled
    };
}

export function constraintAttributes(values: ConstraintValues): AttributeValues {
    return {
        min: values.bounds && minDate,
        max: values.bounds && maxDate,
        unavailable: (values.weekends || values.unavailable) && expression('unavailable')
    };
}

export function rangeAttributes(values: RangeValues): AttributeValues {
    return {
        minDays: values.limit && MIN_DAYS,
        maxDays: values.limit && MAX_DAYS
    };
}

export function pickerAttributes(values: PickerValues): AttributeValues {
    return {
        locale: changed(values.locale, DEFAULT_LOCALE),
        disabled: values.disabled
    };
}

export function contentAttributes(values: Pick<PickerValues, 'surface'>): AttributeValues {
    return {
        surface: changed(values.surface, 'theme')
    };
}

export function valueDeclaration(): string {
    return `    let value = $state<string | null>(${quote(startDate)});`;
}

export function rangeDeclaration(): string {
    return `    let value = $state<[string, string] | null>([${quote(startDate)}, ${quote(endDate)}]);`;
}

/**
 * Prints the body of the example script: `declarations`, then the unavailable dates the
 * constraint controls switched on.
 */
export function script(
    values: ConstraintValues,
    declarations: readonly (string | false)[]
): string {
    const matchers = compact([
        values.weekends && '{ weekday: [0, 6] }',
        ...(values.unavailable ? BOOKED.map(quote) : [])
    ]);
    const lines = compact([
        ...declarations,
        matchers.length > 0 &&
            `
    const unavailable = [${matchers.join(', ')}];`
    ]);

    return lines.join('\n');
}

/** Prints the month and year selects and the months, through the closing Root tag. */
export function headerSnippet(name: string, values: Pick<CalendarValues, 'months'>): string {
    const months = Array.from({ length: values.months }, (_, offset) => {
        return `            ${tag(
            `${name}.Month`,
            {
                offset: offset > 0 && offset,
                showHeading: values.months > 1
            },
            ' />',
            '            '
        )}`;
    });

    return `
        <${name}.Header>
            <${name}.MonthSelect />
            <${name}.YearSelect />
        </${name}.Header>
        <div class="flex max-w-full flex-wrap justify-center gap-3">
${months.join('\n')}
        </div>
    </${name}.Root>`;
}
