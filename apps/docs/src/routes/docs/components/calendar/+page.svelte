<script lang="ts">
    import * as Calendar from '@mielui/svelte/components/calendar';
    import { CodeBlock } from '@mielui/svelte/components/code-block';
    import * as Typography from '@mielui/svelte/components/typography';
    import { ComponentPreview, InstallCommand, Playground } from '#lib/components/docs/index.js';
    import InlineText from '#lib/components/docs/inline-text.svelte';
    import PageIntro from '#lib/components/docs/page-intro.svelte';
    import {
        maxDate,
        minDate,
        startDate,
        unavailableDates
    } from '#lib/components/docs/playground/calendar.js';
    import ConstraintsExample from './examples/constraints.svelte';
    import ConstraintsExampleSrc from './examples/constraints.svelte?raw';
    import EventsExample from './examples/events.svelte';
    import EventsExampleSrc from './examples/events.svelte?raw';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import NavigationExample from './examples/navigation.svelte';
    import NavigationExampleSrc from './examples/navigation.svelte?raw';
    import UnavailableExample from './examples/unavailable.svelte';
    import UnavailableExampleSrc from './examples/unavailable.svelte?raw';
    import WeeksExample from './examples/weeks.svelte';
    import WeeksExampleSrc from './examples/weeks.svelte?raw';
    import { code as playgroundCode, controls as playgroundControls } from './playground';

    let date = $state<string | null>(startDate);

    const usageCode = `<script lang="ts">
    import * as Calendar from '@mielui/svelte/components/calendar';

    let value = $state<string | null>(null);
</${'script'}>

<Calendar.Root bind:value />`;
</script>

<svelte:head>
    <title>Mielui · Calendar</title>
    <meta name="description" content="A composable calendar for choosing a single date." />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <PageIntro title="Calendar">A composable calendar for choosing a single date.</PageIntro>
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
                    unavailable: unavailableDates(values)
                })}
                <div class="mielui-plate max-w-full">
                    {#if values.header === 'selects'}
                        <Calendar.Root bind:value={date} {...root}>
                            <Calendar.Header>
                                <Calendar.MonthSelect />
                                <Calendar.YearSelect />
                            </Calendar.Header>
                            <div class="flex max-w-full flex-wrap justify-center gap-3">
                                {#each Array.from({ length: values.months }, (_, offset) => offset) as offset (offset)}
                                    <Calendar.Month {offset} showHeading={values.months > 1} />
                                {/each}
                            </div>
                        </Calendar.Root>
                    {:else}
                        <Calendar.Root bind:value={date} {...root} />
                    {/if}
                </div>
            {/snippet}
        </Playground>
    </section>
    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command="pnpm dlx @mielui/svelte add calendar" />
    </section>
    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text>
            Bind an ISO date string such as 2026-09-17, or null for no selection. The default view
            renders Header, PrevButton, Heading, NextButton and Month, the same parts you can
            compose yourself. Use Range Calendar for a start and end date.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            Values are date-only ISO strings with no time or time zone, so no date library is
            needed; the date helpers in @ui-sdk/core/date handle arithmetic. Bind month, such as
            2026-09, to control the visible month. Avoid converting a date through a JavaScript Date
            to store it; the string already is the calendar date.
        </Typography.Text>
    </section>
    <section id="examples" class="scroll-mt-20 flex flex-col gap-8">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        <div id="bound-value" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Bound value</Typography.H3>
            <Typography.Text variant="supporting">
                The line under the calendar prints the bound date each time the selection changes.
            </Typography.Text>
            <ComponentPreview code={HeroSrc}><Hero /></ComponentPreview>
        </div>
        <div id="constraints" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Constraints</Typography.H3>
            <Typography.Text variant="supporting">
                Restrict the selectable dates with min, max and unavailable. Dates outside min and
                max cannot be focused; unavailable dates, here the weekends, stay focusable but
                cannot be selected.
            </Typography.Text>
            <ComponentPreview code={ConstraintsExampleSrc}>
                <ConstraintsExample />
            </ComponentPreview>
        </div>
        <div id="navigation" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Month and year navigation</Typography.H3>
            <Typography.Text variant="supporting">
                Replace the default header with MonthSelect and YearSelect. YearSelect offers the
                years from min to max, so set both to make the navigation range clear.
            </Typography.Text>
            <ComponentPreview code={NavigationExampleSrc}>
                <NavigationExample />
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
            Page Up and Page Down change the visible month, Shift with Page Up or Page Down changes
            the year, and Enter or Space selects. Focus and selection are distinct. A disabled
            calendar has no tab stop; a readOnly calendar remains navigable. The today indicator and
            unavailable strike-through provide cues beyond color.
        </Typography.Text>
        <Typography.Text>
            The standalone calendar does not create a form field. Add a named hidden input when it
            participates in a form, or use the corresponding date picker for editable fields and
            form serialization. The calendar grid stays still during navigation; only state feedback
            changes.
        </Typography.Text>
    </section>
    <section id="selection-events" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Selection events</Typography.H2>
        <Typography.Text variant="supporting">
            <InlineText
                text={"`onValueChange` runs with the new ISO date and change details each time the selection changes. Clicking the selected date again clears it, and the callback then receives `null`. Set `deselectable={false}` to keep a date selected until another one replaces it."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"The calendar also tracks `month`, the first month on screen, such as `2026-09`. `onMonthChange` runs when that moves, for example when someone pages to the next month. `onFocusedChange` runs before keyboard focus moves to another day."}
            />
        </Typography.Text>
        <ComponentPreview code={EventsExampleSrc}>
            <EventsExample />
        </ComponentPreview>
    </section>
    <section id="weeks-and-months" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Weeks and months</Typography.H2>
        <Typography.Text variant="supporting">
            <InlineText
                text={"`weekStartsOn` sets the first column, from 0 for Sunday to 6 for Saturday, and falls back to the locale. `weekdayFormat` picks `narrow`, `short`, `long` or `two-letter` weekday names. `fixedWeeks` is on by default and always draws six rows so the height never jumps between months. Turn it off to draw only the weeks a month needs. Days from the neighbouring months fill the grid; pressing one selects it and shows its month. Set `showOutsideDays={false}` to leave those cells blank."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"`months` shows several months side by side. With more than one, the arrows move a single month at a time unless you set `pageBy=\"page\"`, which jumps by the number of months shown."}
            />
        </Typography.Text>
        <ComponentPreview code={WeeksExampleSrc}>
            <WeeksExample />
        </ComponentPreview>
    </section>
    <section id="unavailable-dates-and-formats" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Unavailable dates and formats</Typography.H2>
        <Typography.Text variant="supporting">
            <InlineText
                text={"`unavailable` takes ISO dates, `{ from, to }` spans, `{ weekday: [0, 6] }` for weekends, `{ before }`, `{ after }`, a function, or a list of these. An unavailable date is struck through and can still be focused, so keyboard users can read why it is off limits, but it cannot be picked. Dates outside `min` and `max` cannot be focused at all."}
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
        <ComponentPreview code={UnavailableExampleSrc}>
            <UnavailableExample />
        </ComponentPreview>
    </section>
</div>
