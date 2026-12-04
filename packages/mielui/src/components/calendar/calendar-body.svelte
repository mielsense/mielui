<script lang="ts">
    import Header from './calendar-header.svelte';
    import Heading from './calendar-heading.svelte';
    import Month from './calendar-month.svelte';
    import NextButton from './calendar-next-button.svelte';
    import PrevButton from './calendar-prev-button.svelte';
    import { getCalendarContext } from './context';

    const context = getCalendarContext();
</script>

<Header>
    <PrevButton />
    <Heading />
    <NextButton />
</Header>
<div class="flex max-w-full flex-wrap justify-center gap-3">
    {#each { length: context.months }, offset}
        <Month {offset} showHeading={context.months > 1} />
    {/each}
</div>
