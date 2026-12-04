<script lang="ts">
    import { Button } from '@mielui/svelte/components/button';
    import { buttonAttributes } from '../../components/_internal/button-attributes';
    import type { QuestionActionProps } from '.';
    import { getQuestionContext } from './context';

    let { children, disabled = false, ...rest }: QuestionActionProps = $props();

    const context = getQuestionContext();
    const attributes = $derived(buttonAttributes(rest));
</script>

<Button
    {...attributes}
    type="button"
    variant="quiet"
    size="md"
    data-ui="question-cancel"
    disabled={context.disabled || context.busy || !!disabled}
    onclick={(event) => {
        attributes.onclick?.(event);
        if (!event.defaultPrevented) {
            context.cancel(event);
        }
    }}
>
    {@render children?.()}
</Button>
