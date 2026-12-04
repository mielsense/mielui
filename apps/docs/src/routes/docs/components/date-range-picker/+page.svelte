<script lang="ts">
    import { CodeBlock } from '@mielui/svelte/components/code-block';
    import * as DateRangePicker from '@mielui/svelte/components/date-range-picker';
    import * as Typography from '@mielui/svelte/components/typography';
    import { ComponentPreview, InstallCommand, Playground } from '#lib/components/docs/index.js';
    import InlineText from '#lib/components/docs/inline-text.svelte';
    import PageIntro from '#lib/components/docs/page-intro.svelte';
    import {
        endDate,
        MAX_DAYS,
        MIN_DAYS,
        maxDate,
        minDate,
        startDate,
        unavailableDates
    } from '#lib/components/docs/playground/calendar.js';
    import DisabledExample from './examples/disabled.svelte';
    import DisabledExampleSrc from './examples/disabled.svelte?raw';
    import EventsExample from './examples/events.svelte';
    import EventsExampleSrc from './examples/events.svelte?raw';
    import ExcludeDisabledExample from './examples/exclude-disabled.svelte';
    import ExcludeDisabledExampleSrc from './examples/exclude-disabled.svelte?raw';
    import FormExample from './examples/form.svelte';
    import FormExampleSrc from './examples/form.svelte?raw';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import RangeLengthExample from './examples/range-length.svelte';
    import RangeLengthExampleSrc from './examples/range-length.svelte?raw';
    import TwoMonthsExample from './examples/two-months.svelte';
    import TwoMonthsExampleSrc from './examples/two-months.svelte?raw';
    import { code as playgroundCode, controls as playgroundControls } from './playground';

    let range = $state<[string, string] | null>([startDate, endDate]);

    const usageCode = `<script lang="ts">
    import * as DateRangePicker from '@mielui/svelte/components/date-range-picker';

    let value = $state<[string, string] | null>(null);
</${'script'}>

<DateRangePicker.Root bind:value>
    <DateRangePicker.Label>Travel dates</DateRangePicker.Label>
    <DateRangePicker.Input type="start" name="arrival" aria-label="Arrival" />
    <DateRangePicker.Input type="end" name="departure" aria-label="Departure" />
    <DateRangePicker.Trigger />
    <DateRangePicker.Content>
        <DateRangePicker.Calendar />
    </DateRangePicker.Content>
</DateRangePicker.Root>`;

    const labelsCode = `<script lang="ts">
    import * as DateRangePicker from '@mielui/svelte/components/date-range-picker';
    import type { DateRangePickerLabels } from '@mielui/svelte/components/date-range-picker';

    const labels: DateRangePickerLabels = {
        trigger: 'Choisir des dates',
        content: 'Calendrier',
        invalid: 'Saisissez une date valide.'
    };
</${'script'}>

<DateRangePicker.Root locale="fr-FR" {labels}>
    <DateRangePicker.Label>Dates du séjour</DateRangePicker.Label>
    <DateRangePicker.Input type="start" name="arrival" aria-label="Arrivée" />
    <DateRangePicker.Input type="end" name="departure" aria-label="Départ" />
    <DateRangePicker.Trigger />
    <DateRangePicker.Content>
        <DateRangePicker.Calendar />
    </DateRangePicker.Content>
</DateRangePicker.Root>`;
</script>

<svelte:head>
    <title>Mielui · Date Range Picker</title>
    <meta name="description" content="Editable start and end dates with a shared calendar popup." />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <PageIntro title="Date Range Picker">
        Editable start and end dates with a shared calendar popup.
    </PageIntro>
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <Playground controls={playgroundControls} code={playgroundCode}>
            {#snippet children(values)}
                <div class="w-full max-w-lg">
                    <DateRangePicker.Root
                        bind:value={range}
                        locale={values.locale}
                        disabled={values.disabled}
                        min={values.bounds ? minDate : undefined}
                        max={values.bounds ? maxDate : undefined}
                        unavailable={unavailableDates(values)}
                        minDays={values.limit ? MIN_DAYS : undefined}
                        maxDays={values.limit ? MAX_DAYS : undefined}
                    >
                        <div class="grid gap-2">
                            {#if values.label}
                                <DateRangePicker.Label>Travel dates</DateRangePicker.Label>
                            {/if}
                            <div class="flex flex-wrap items-center gap-2">
                                <DateRangePicker.Input
                                    type="start"
                                    name="startDate"
                                    aria-label="Start date"
                                />
                                <DateRangePicker.Input
                                    type="end"
                                    name="endDate"
                                    aria-label="End date"
                                />
                                <DateRangePicker.Trigger />
                            </div>
                        </div>
                        <DateRangePicker.Content
                            surface={values.surface === 'theme' ? undefined : values.surface}
                        >
                            <DateRangePicker.Calendar />
                        </DateRangePicker.Content>
                    </DateRangePicker.Root>
                </div>
            {/snippet}
        </Playground>
    </section>
    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command="pnpm dlx @mielui/svelte add date-range-picker" />
    </section>
    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text>
            Compose two Inputs with type="start" and type="end". Each Input accepts its own form
            name. Bind a [start, end] pair of ISO date strings, or null. The value changes once both
            ends are set, so a half-picked range never reaches it.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            Values are date-only ISO strings such as 2026-09-17, with no time or time zone, so no
            date library is needed. Bind month, such as 2026-09, to control the visible month. An
            explicit locale keeps server and client formatting predictable. Save each end as it is.
        </Typography.Text>
    </section>
    <section id="examples" class="scroll-mt-20 flex flex-col gap-8">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        <div id="helper-text" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Helper text</Typography.H3>
            <Typography.Text variant="supporting">
                A line under the fields tells people they can type each date or pick the range.
            </Typography.Text>
            <ComponentPreview code={HeroSrc}><Hero /></ComponentPreview>
        </div>
        <div id="two-months" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Two months</Typography.H3>
            <Typography.Text variant="supporting">
                months shows several months side by side, and pageBy="page" moves the arrows by that
                many. A range can start in one month and end in the next. Months wrap in narrow
                containers.
            </Typography.Text>
            <ComponentPreview code={TwoMonthsExampleSrc}>
                <TwoMonthsExample />
            </ComponentPreview>
        </div>
        <div id="range-length" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Range length</Typography.H3>
            <Typography.Text variant="supporting">
                minDays and maxDays limit how long a range can be, counting both endpoints. Picking
                an end date outside the limit starts a new range from that date, so tell people the
                limit next to the field.
            </Typography.Text>
            <ComponentPreview code={RangeLengthExampleSrc}>
                <RangeLengthExample />
            </ComponentPreview>
        </div>
        <div id="disabled" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Disabled</Typography.H3>
            <Typography.Text variant="supporting">
                disabled turns off both fields and the trigger. readOnly keeps the calendar
                navigable but blocks changes to the value.
            </Typography.Text>
            <ComponentPreview code={DisabledExampleSrc}>
                <DisabledExample />
            </ComponentPreview>
        </div>
    </section>
    <section id="form" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Forms and reset</Typography.H2>
        <Typography.Text>
            Each named Input submits its ISO date through a hidden input. Required fields and text
            that is not a date block submission, and focus moves to the field. Disabled fields are
            omitted. Reset restores defaultValue. Input also accepts form to associate it with an
            external form.
        </Typography.Text>
        <ComponentPreview code={FormExampleSrc}><FormExample /></ComponentPreview>
    </section>
    <section id="composition" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Composition and accessibility</Typography.H2>
        <Typography.Text>
            Pass children to Calendar to replace the default header and months. Keep the default
            Month, or compose Grid, Weekdays, Weekday, Weeks and Day to restyle individual regions.
            Grid and Month take offset, the index of the month they show. Month also accepts a
            day(date) snippet. Header, Heading, PrevButton, NextButton, MonthSelect and YearSelect
            can be omitted, reordered or replaced with another documented composition.
        </Typography.Text>
        <Typography.Text>
            Styled parts forward native attributes and expose bind:element for their underlying
            element. On Root, bind:element refers to the element that wraps its parts. Alt+Down
            Arrow in either field opens the calendar. Arrow keys move between days, Home and End go
            to the start and end of the week, Page Up and Page Down change the visible month, and
            Enter or Space picks the start and then the end. Escape closes the panel and returns
            focus to the trigger. The today indicator and unavailable strike-through provide cues
            beyond color.
        </Typography.Text>
        <Typography.Text>
            Each Input marks text that is not a date with aria-invalid and data-invalid, and keeps
            the previous value. Put name on each Input for ISO-value form submission, and required
            on Root. The panel opens in the browser's top layer, in place, so no portal is needed;
            motion respects reduced-motion preferences.
        </Typography.Text>
    </section>
    <section id="labels" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Labels</Typography.H2>
        <Typography.Text>
            Built-in text is English. Pass a DateRangePickerLabels object to labels on Root to
            translate or reword the trigger name, the panel name and the validation message. Every
            key is optional, and an omitted key keeps its English default.
        </Typography.Text>
        <CodeBlock code={labelsCode} lang="svelte" copy="overlay" />
    </section>
    <section id="range-events" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Range events</Typography.H2>
        <Typography.Text variant="supporting">
            <InlineText
                text={"`onValueChange` runs once both ends are set, with the `[start, end]` pair and change details. Call `details.cancel()` to reject a range your own rule forbids. `onMonthChange` runs when the visible month changes."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"The panel closes once both ends are picked. Set `closeOnSelect={false}` to keep it open. Bind `open` to control it yourself, with `onOpenChange` for each change and its reason, and `onOpenChangeComplete` for the moment the animation ends."}
            />
        </Typography.Text>
        <ComponentPreview code={EventsExampleSrc}>
            <EventsExample />
        </ComponentPreview>
    </section>
    <section id="unavailable-dates" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Unavailable dates</Typography.H2>
        <Typography.Text variant="supporting">
            <InlineText
                text={"`min` and `max` bound the dates that can be typed or picked; dates outside them cannot be focused. `unavailable` takes ISO dates, `{ from, to }` spans, `{ weekday: [0, 6] }` for weekends, `{ before }`, `{ after }`, a function, or a list of these. An unavailable date is struck through and can still be focused, so keyboard users can read why it is off limits, but it cannot be picked, and typing it marks the field invalid."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"A range cannot span an unavailable date by default, so here a range stays within one week. Set `allowUnavailable` when a range may hold them, like a stay over a booked night."}
            />
        </Typography.Text>
        <ComponentPreview code={ExcludeDisabledExampleSrc}>
            <ExcludeDisabledExample />
        </ComponentPreview>
    </section>
    <section id="grid-and-field" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading"
            >Grid, formats and the typed fields</Typography.H2
        >
        <Typography.Text variant="supporting">
            <InlineText
                text={"`weekStartsOn` sets the first column, from 0 for Sunday to 6 for Saturday, and falls back to the locale. `weekdayFormat` picks `narrow`, `short`, `long` or `two-letter` weekday names. `fixedWeeks` is on by default and always draws six rows so the height never jumps between months. Days from the neighbouring months fill the grid; pressing one picks it and shows its month. Set `showOutsideDays={false}` to leave those cells blank. `monthFormat` names the months in the heading and MonthSelect."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"Each typed field accepts the locale's date order, ISO dates, digits without separators, two-digit years, and month names in the locale or English. Text that is not a date stays visible, sets `aria-invalid` and `data-invalid`, and blocks the form until it is fixed or cleared. Dates are date-only: there is no time of day."}
            />
        </Typography.Text>
    </section>
    <section id="panel-position" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Panel position and dismissal</Typography.H2>
        <Typography.Text variant="supporting">
            <InlineText
                text={"Content positions the calendar panel in the browser's top layer, against the start Input. `side` picks the edge of that field it opens from and flips when there is no room, `align` lines it up along that edge, `sideOffset` is the gap in pixels, `alignOffset` nudges it along the edge, and `collisionPadding` keeps it away from the viewport edges."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"Escape, a press outside and focus leaving close the panel; `onOpenChange` reports each with its reason, and `details.cancel()` keeps it open. `surface` picks solid or glass."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"When you compose the calendar yourself, Weekdays takes a `children(index)` snippet and Weeks a `children(cell)` snippet, so you can render your own Weekday and Day. Day and Weekday take a `children(state)` snippet for custom content. Month takes `showHeading` to print the month name above its grid, which Calendar turns on by itself when Root shows more than one month."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText text={"Root, Input, Trigger, Calendar and Content also accept `style`."} />
        </Typography.Text>
    </section>
</div>
