<script lang="ts">
    import { cn, type WithElement } from '@mielui/svelte/utils';
    import { DatePickerInput } from '@ui-sdk/svelte/date-picker';
    import { untrack } from 'svelte';
    import type { HTMLInputAttributes } from 'svelte/elements';
    import { input } from '../input/variants';
    import { getDatePickerContext } from './context';
    import { invalidMessage } from './validity';
    import { dateFieldClasses } from './variants';

    let {
        class: className,
        name,
        form,
        id,
        placeholder,
        end = false,
        element = $bindable(null),
        ...rest
    }: WithElement<
        Omit<HTMLInputAttributes, 'type' | 'value' | 'children' | 'form'> & {
            form?: string;
            end?: boolean;
        },
        HTMLInputElement
    > = $props();
    const context = getDatePickerContext();
    const type = untrack(() => (end ? 'end' : 'start'));

    context.setField(type, {
        get id() {
            return id ?? context.inputId(type);
        },
        get name() {
            return name ?? undefined;
        },
        get form() {
            return form;
        }
    });
    $effect(() => {
        return () => {
            context.setField(type, undefined);
        };
    });
</script>

<DatePickerInput
    {...rest}
    end={type === 'end'}
    id={id ?? context.inputId(type)}
    placeholder={placeholder ?? context.placeholder}
>
    {#snippet render({ props, state })}
        {const invalid = $derived(state.invalid)}
        <input
            data-ui="date-picker-input"
            {...props}
            bind:this={element}
            {@attach invalidMessage(context.labels.invalid, invalid)}
            class={cn(className, dateFieldClasses, input({ variant: 'outline' }))}
        />
    {/snippet}
</DatePickerInput>
