<script lang="ts">
    import { numberShuffle } from '@mielui/svelte/attachments/number-shuffle';
    import { Button } from '@mielui/svelte/components/button';
    import * as TagInput from '@mielui/svelte/components/tag-input';

    let tags = $state(['svelte', 'design-system']);
    let message = $state('');

    function save() {
        message = tags.length ? `Saved topics: ${tags.join(', ')}.` : 'Saved without topics.';
    }
</script>

<div class="w-full max-w-md space-y-4">
    <TagInput.Root bind:tags label="Topics" description="Type a topic and press Enter.">
        <TagInput.List />
        <TagInput.Input placeholder="Add a topic…" />
    </TagInput.Root>

    <div class="flex items-center justify-between gap-3">
        <p class="text-sm text-foreground-muted">
            <span {@attach numberShuffle({ value: tags.length })}>{tags.length}</span>
            topics
        </p>
        <div class="flex gap-2">
            <Button
                variant="ghost"
                onclick={() => {
                    tags = [];
                }}
            >
                Clear
            </Button>
            <Button onclick={save}>Save</Button>
        </div>
    </div>
    <p role="status" class="text-sm text-foreground-muted">{message}</p>
</div>
