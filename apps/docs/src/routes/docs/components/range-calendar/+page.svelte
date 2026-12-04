<script lang="ts">
    import { CodeBlock } from '@mielui/svelte/components/code-block';
    import * as RangeCalendar from '@mielui/svelte/components/range-calendar';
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
    import Constraints from './examples/constraints.svelte';
    import ConstraintsSrc from './examples/constraints.svelte?raw';
    import EventsExample from './examples/events.svelte';
    import EventsExampleSrc from './examples/events.svelte?raw';
    import ExcludeDisabledExample from './examples/exclude-disabled.svelte';
    import ExcludeDisabledExampleSrc from './examples/exclude-disabled.svelte?raw';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import TwoMonthsExample from './examples/two-months.svelte';
    import TwoMonthsExampleSrc from './examples/two-months.svelte?raw';
    import { code as playgroundCode, controls as playgroundControls } from './playground';

    let range = $state<[string, string] | null>([startDate, endDate]);

    const usageCode = `<script lang="ts">
    import * as RangeCalendar from '@mielui/svelte/components/range-calendar';

    let value = $state<[string, string] | null>(null);
</${'script'}>

<RangeCalendar.Root bind:value />`;
</script>

<svelte:head>
    <title>Mielui · Range Calendar</title>
    <meta
        name="description"
        content="Choose a start and end date with keyboard navigation and a continuous range highlight."
    />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <PageIntro title="Range Calendar">
        Choose a start and end date with keyboard navigation and a continuous range highlight.
    </PageIntro>
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <Playground controls={playgroundControls} code={playgroundCode}>
            {#snippet children(values)}
                {const root = $derived({
                    locale: values.locale,
                    weekdayFormat: values.weekdayFormat,
                    months: values.months,
                    disabled: values.disabled,
                    min: values.bounds ? minDate : undefined,
                    max: values.bounds ? maxDate : undefined,
                    unavailable: unavailableDates(values),
                    minDays: values.limit ? MIN_DAYS : undefined,
                    maxDays: values.limit ? MAX_DAYS : undefined
                })}
                <div class="mielui-plate max-w-full">
                    {#if values.header === 'selects'}
                        <RangeCalendar.Root bind:value={range} {...root}>
                            <RangeCalendar.Header>
                                <RangeCalendar.MonthSelect />
                                <RangeCalendar.YearSelect />
                            </RangeCalendar.Header>
                            <div class="flex max-w-full flex-wrap justify-center gap-3">
                                {#each Array.from({ length: values.months }, (_, offset) => offset) as offset (offset)}
                                    <RangeCalendar.Month {offset} showHeading={values.months > 1} />
                                {/each}
                            </div>
                        </RangeCalendar.Root>
                    {:else}
                        <RangeCalendar.Root bind:value={range} {...root} />
                    {/if}
                </div>
            {/snippet}
        </Playground>
    </section>
    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command="pnpm dlx @mielui/svelte add range-calendar" />
    </section>
    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text>
            Bind a [start, end] pair of ISO date strings, or null. The value only changes once both
            ends are picked. The default view renders Header, PrevButton, Heading, NextButton and
            Month, the same parts you can compose yourself.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            Values are date-only ISO strings with no time or time zone, so no date library is
            needed; the date helpers in @ui-sdk/core/date handle arithmetic. Bind month, such as
            2026-09, to control the visible month. Save each endpoint as it is; the strings already
            are the calendar dates.
        </Typography.Text>
    </section>
    <section id="examples" class="scroll-mt-20 flex flex-col gap-8">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        <div id="bound-range" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Bound range</Typography.H3>
            <Typography.Text variant="supporting">
                The line under the calendar prints the start and end dates as they change.
            </Typography.Text>
            <ComponentPreview code={HeroSrc}><Hero /></ComponentPreview>
        </div>
        <div id="two-months" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Two months</Typography.H3>
            <Typography.Text variant="supporting">
                months shows several months side by side, and pageBy="page" moves the arrows by that
                many. A range can start in one month and end in the next.
            </Typography.Text>
            <ComponentPreview code={TwoMonthsExampleSrc}>
                <TwoMonthsExample />
            </ComponentPreview>
        </div>
    </section>
    <section id="composition" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Composition and accessibility</Typography.H2>
        <Typography.Text>
            Pass children to Root to replace the default header and months. Keep the default Month,
            or compose Grid, Weekdays, Weekday, Weeks and Day to restyle individual regions. Grid
            and Month take offset, the index of the month they show. Month also accepts a day(date)
            snippet. Header, Heading, PrevButton, NextButton, MonthSelect and YearSelect can be
            omitted, reordered or replaced with another documented composition.
        </Typography.Text>
        <Typography.Text>
            Styled parts forward native attributes and expose bind:element for their underlying
            element. Arrow keys move between days, Home and End go to the start and end of the week,
            Page Up and Page Down change the visible month, and Enter or Space picks the start and
            then the end. Moving focus after the start previews the range, and Escape drops an
            unfinished range. A disabled calendar has no tab stop; a readOnly calendar remains
            navigable. The today indicator and unavailable strike-through provide cues beyond color.
        </Typography.Text>
        <Typography.Text>
            The standalone calendar does not create a form field. Add a named hidden input when it
            participates in a form, or use the corresponding date picker for editable fields and
            form serialization. The calendar grid stays still during navigation; only state feedback
            changes.
        </Typography.Text>
    </section>
    <section id="bounds" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Bounds and custom composition</Typography.H2>
        <Typography.Text variant="supporting">
            minDays and maxDays limit a range to two to seven days, counting both ends. A second
            pick outside that limit keeps the start, so another end can be chosen. min and max keep
            the range in September, so this composition leaves out the navigation buttons.
        </Typography.Text>
        <ComponentPreview code={ConstraintsSrc}><Constraints /></ComponentPreview>
    </section>
    <section id="range-events" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Range events</Typography.H2>
        <Typography.Text variant="supporting">
            <InlineText
                text={"`onValueChange` runs with the new `[start, end]` pair once both ends are set. `onAnchorChange` runs when the first click picks a start, and with `null` when the range finishes or Escape drops it. Use it to react to the first click."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"`onMonthChange` runs when the visible month changes, and `disabled` on Root turns the whole calendar off."}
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
                text={"`unavailable` takes ISO dates, `{ from, to }` spans, `{ weekday: [0, 6] }` for weekends, `{ before }`, `{ after }`, a function, or a list of these. An unavailable date is struck through and can still be focused, so keyboard users can read why it is off limits, but it cannot be picked. Dates outside `min` and `max` cannot be focused at all."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"A range cannot span an unavailable date, so a booking never covers a closed day; the dates past one cannot end the range. Set `allowUnavailable` to let a range hold unavailable dates between its ends."}
            />
        </Typography.Text>
        <ComponentPreview code={ExcludeDisabledExampleSrc}>
            <ExcludeDisabledExample />
        </ComponentPreview>
    </section>
    <section id="grid-and-formats" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Grid, formats and parts</Typography.H2>
        <Typography.Text variant="supporting">
            <InlineText
                text={"`weekStartsOn` sets the first column, from 0 for Sunday to 6 for Saturday, and falls back to the locale. `weekdayFormat` picks `narrow`, `short`, `long` or `two-letter` weekday names. `fixedWeeks` is on by default and always draws six rows so the height never jumps between months. Turn it off to draw only the weeks a month needs. Days from the neighbouring months fill the grid; pressing one picks it and shows its month. Set `showOutsideDays={false}` to leave those cells blank."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"`monthFormat` on Root controls how the heading and MonthSelect name months: `narrow`, `short` or `long`. YearSelect offers the years from `min` to `max`, or ten years either side of the year shown when they are missing."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"When you compose the calendar yourself, Weekdays takes a `children(index)` snippet and Weeks a `children(cell)` snippet, so you can render your own Weekday and Day. Day and Weekday take a `children(state)` snippet for custom content. Month takes `showHeading` to print the month name above its grid, which Root turns on by itself when it shows more than one month."}
            />
        </Typography.Text>
    </section>
</div>
