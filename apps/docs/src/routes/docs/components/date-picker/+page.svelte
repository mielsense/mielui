<script lang="ts">
    import { CodeBlock } from '@mielui/svelte/components/code-block';
    import * as DatePicker from '@mielui/svelte/components/date-picker';
    import * as Group from '@mielui/svelte/components/group';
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
    import CalendarOptionsExample from './examples/calendar-options.svelte';
    import CalendarOptionsExampleSrc from './examples/calendar-options.svelte?raw';
    import DisabledExample from './examples/disabled.svelte';
    import DisabledExampleSrc from './examples/disabled.svelte?raw';
    import FormExample from './examples/form.svelte';
    import FormExampleSrc from './examples/form.svelte?raw';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import LocalizedExample from './examples/localized.svelte';
    import LocalizedExampleSrc from './examples/localized.svelte?raw';
    import StayOpenExample from './examples/stay-open.svelte';
    import StayOpenExampleSrc from './examples/stay-open.svelte?raw';
    import ValidateExample from './examples/validate.svelte';
    import ValidateExampleSrc from './examples/validate.svelte?raw';
    import { code as playgroundCode, controls as playgroundControls } from './playground';

    let date = $state<string | null>(startDate);

    const usageCode = `<script lang="ts">
    import * as DatePicker from '@mielui/svelte/components/date-picker';

    let value = $state<string | null>(null);
</${'script'}>

<DatePicker.Root bind:value>
    <DatePicker.Label>Publish date</DatePicker.Label>
    <DatePicker.Input name="publishDate" />
    <DatePicker.Trigger />
    <DatePicker.Content>
        <DatePicker.Calendar />
    </DatePicker.Content>
</DatePicker.Root>`;

    const labelsCode = `<script lang="ts">
    import * as DatePicker from '@mielui/svelte/components/date-picker';
    import type { DatePickerLabels } from '@mielui/svelte/components/date-picker';

    const labels: DatePickerLabels = {
        trigger: 'Choisir une date',
        content: 'Calendrier',
        invalid: 'Saisissez une date valide.'
    };
</${'script'}>

<DatePicker.Root locale="fr-FR" {labels}>
    <DatePicker.Label>Date du rendez-vous</DatePicker.Label>
    <DatePicker.Input name="appointment" />
    <DatePicker.Trigger />
    <DatePicker.Content>
        <DatePicker.Calendar />
    </DatePicker.Content>
</DatePicker.Root>`;
</script>

<svelte:head>
    <title>Mielui · Date Picker</title>
    <meta name="description" content="An editable date field with a calendar popup." />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <PageIntro title="Date Picker">An editable date field with a calendar popup.</PageIntro>
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <Playground controls={playgroundControls} code={playgroundCode}>
            {#snippet children(values)}
                <div class="w-full max-w-sm">
                    <DatePicker.Root
                        bind:value={date}
                        locale={values.locale}
                        disabled={values.disabled}
                        min={values.bounds ? minDate : undefined}
                        max={values.bounds ? maxDate : undefined}
                        unavailable={unavailableDates(values)}
                    >
                        <div class="grid gap-2">
                            {#if values.label}
                                <DatePicker.Label>Publish date</DatePicker.Label>
                            {/if}
                            <Group.Root aria-label="Publish date controls" class="w-full">
                                <DatePicker.Input
                                    name="publishDate"
                                    aria-label={values.label ? undefined : 'Publish date'}
                                />
                                <Group.Separator />
                                <DatePicker.Trigger />
                            </Group.Root>
                        </div>
                        <DatePicker.Content
                            surface={values.surface === 'theme' ? undefined : values.surface}
                        >
                            <DatePicker.Calendar />
                        </DatePicker.Content>
                    </DatePicker.Root>
                </div>
            {/snippet}
        </Playground>
    </section>
    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command="pnpm dlx @mielui/svelte add date-picker" />
    </section>
    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text>
            Compose Label, Input, Trigger and Content around Calendar. Input is a text field that
            reads a date typed in the locale's order, such as 09/17/2026 in American English, when
            you press Enter or leave it. Add name to include the date in form data. The field and
            calendar share the same ISO date string, or null.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            Values are date-only ISO strings such as 2026-09-17, with no time or time zone, so no
            date library is needed. Bind month, such as 2026-09, to control the visible month. An
            explicit locale keeps server and client formatting predictable.
        </Typography.Text>
    </section>
    <section id="examples" class="scroll-mt-20 flex flex-col gap-8">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        <div id="helper-text" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Helper text</Typography.H3>
            <Typography.Text variant="supporting">
                A line under the field tells people they can type the date or pick it.
            </Typography.Text>
            <ComponentPreview code={HeroSrc}><Hero /></ComponentPreview>
        </div>
        <div id="localized" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Localized input</Typography.H3>
            <Typography.Text variant="supporting">
                locale sets the typed date order, the placeholder, weekday names and month names.
                Pass labels to translate the trigger and panel names, and set weekStartsOn when the
                first day must not follow the locale.
            </Typography.Text>
            <ComponentPreview code={LocalizedExampleSrc}>
                <LocalizedExample />
            </ComponentPreview>
        </div>
        <div id="disabled" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Disabled</Typography.H3>
            <Typography.Text variant="supporting">
                disabled turns off the field and the trigger. readOnly keeps the calendar navigable
                but blocks changes to the value.
            </Typography.Text>
            <ComponentPreview code={DisabledExampleSrc}>
                <DisabledExample />
            </ComponentPreview>
        </div>
    </section>
    <section id="form" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Forms and reset</Typography.H2>
        <Typography.Text>
            A named Input submits its ISO date value through a hidden input. Required fields and
            text that is not a date block submission, and focus moves to the field. Disabled fields
            are omitted. Reset restores defaultValue. Input also accepts form to associate it with
            an external form.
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
            Arrow in the field opens the calendar, which moves focus to the selected date, or today.
            Arrow keys move between days, Home and End go to the start and end of the week, Page Up
            and Page Down change the visible month, and Enter or Space selects and closes. Escape
            closes the panel and returns focus to the trigger. The today indicator and unavailable
            strike-through provide cues beyond color.
        </Typography.Text>
        <Typography.Text>
            Input marks text that is not a date with aria-invalid and data-invalid, and keeps the
            previous value. Put name on Input for ISO-value form submission, and required on Root.
            The panel opens in the browser's top layer, in place, so no portal is needed; motion
            respects reduced-motion preferences.
        </Typography.Text>
    </section>
    <section id="labels" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Labels</Typography.H2>
        <Typography.Text>
            Built-in text is English. Pass a DatePickerLabels object to labels on Root to translate
            or reword the trigger name, the panel name and the validation message. Every key is
            optional, and an omitted key keeps its English default.
        </Typography.Text>
        <CodeBlock code={labelsCode} lang="svelte" copy="overlay" />
    </section>
    <section id="calendar-options" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Calendar options</Typography.H2>
        <Typography.Text variant="supporting">
            <InlineText
                text={"Root passes the calendar's options through to the panel. `min` and `max` bound the dates that can be typed or picked. `unavailable` takes ISO dates, `{ from, to }` spans, `{ weekday: [0, 6] }` for weekends, `{ before }`, `{ after }`, a function, or a list of these. An unavailable date is struck through and can still be focused, so keyboard users can read why it is off limits, but it cannot be picked, and typing it marks the field invalid."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"`months` shows more than one month and `pageBy=\"page\"` makes the arrows jump by that many. `weekdayFormat`, `fixedWeeks` and `showOutsideDays` shape the grid the same way they do on [Calendar](/docs/components/calendar), and `monthFormat` names the months."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"`onValueChange` runs with each new date and change details, and `onMonthChange` runs when the visible month changes. Opening the panel puts keyboard focus on the selected day, or today."}
            />
        </Typography.Text>
        <ComponentPreview code={CalendarOptionsExampleSrc}>
            <CalendarOptionsExample />
        </ComponentPreview>
    </section>
    <section id="opening-and-closing" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Opening and closing</Typography.H2>
        <Typography.Text variant="supporting">
            <InlineText
                text={"Bind `open` on Root to control the panel, and use `onOpenChange` to hear about each change and its reason. `onOpenChangeComplete` runs after the open or close animation has finished. The panel closes once a date is picked. Set `closeOnSelect={false}` to keep it open, which helps when people compare a few dates before deciding."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"Trigger opens and closes the panel on click, Enter or Space. Escape, a press outside, or Tab leaving the panel close it."}
            />
        </Typography.Text>
        <ComponentPreview code={StayOpenExampleSrc}>
            <StayOpenExample />
        </ComponentPreview>
    </section>
    <section id="validation-and-field" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Validation and the typed field</Typography.H2>
        <Typography.Text variant="supporting">
            <InlineText
                text={"`onValueChange` receives the date and change details. Call `details.cancel()` to reject a date your own rule forbids; the value stays as it was, and you can show why."}
            />
        </Typography.Text>
        <Typography.Text variant="supporting">
            <InlineText
                text={"The typed field accepts the locale's date order, ISO dates, digits without separators, two-digit years, and month names in the locale or English. A date without a year uses the current year. Text that is not a date stays visible, sets `aria-invalid` and `data-invalid`, and blocks the form until it is fixed or cleared. The field formats a valid date once it is committed. Dates are date-only: there is no time of day."}
            />
        </Typography.Text>
        <ComponentPreview code={ValidateExampleSrc}>
            <ValidateExample />
        </ComponentPreview>
    </section>
    <section id="panel-position" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Panel position and dismissal</Typography.H2>
        <Typography.Text variant="supporting">
            <InlineText
                text={"Content positions the calendar panel in the browser's top layer, against Input, or Trigger when there is no Input. `side` picks the edge of the field it opens from and flips when there is no room, `align` lines it up along that edge, `sideOffset` is the gap in pixels, `alignOffset` nudges it along the edge, and `collisionPadding` keeps it away from the viewport edges."}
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
