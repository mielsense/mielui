<script lang="ts">
    import Button from '@mielui/svelte/components/button';
    import * as Command from '@mielui/svelte/components/command';
    import * as Dialog from '@mielui/svelte/components/dialog';
    import Kbd, { type KbdLabels } from '@mielui/svelte/components/kbd';

    let {
        mode = 'button',
        shortcut = 'cmd+k',
        disabled = false,
        labels,
        onactivate = () => {},
        ondialogactivate = () => {}
    }: {
        mode?: 'button' | 'standalone' | 'command' | 'dialog';
        shortcut?: string;
        disabled?: boolean;
        labels?: KbdLabels;
        onactivate?: () => void;
        ondialogactivate?: () => void;
    } = $props();
</script>

{#if mode === 'command'}
    <Command.Root>
        <Command.Trigger data-testid="command-trigger">
            Open command
            <Kbd {shortcut} data-testid="shortcut" />
        </Command.Trigger>
        <Command.Content>
            <Command.Search placeholder="Search commands" />
            <Command.Results />
        </Command.Content>
    </Command.Root>
{:else if mode === 'dialog'}
    <Button onclick={onactivate} data-testid="owner">
        Run page action
        <Kbd {shortcut} data-testid="shortcut" />
    </Button>
    <Dialog.Root open>
        <Dialog.Content>
            <Dialog.Header>
                <Dialog.Title>Shortcut dialog</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
                <Button onclick={ondialogactivate} data-testid="dialog-owner">
                    Run dialog action
                    <Kbd shortcut="cmd+j" data-testid="dialog-shortcut" />
                </Button>
            </Dialog.Body>
        </Dialog.Content>
    </Dialog.Root>
{:else if mode === 'standalone'}
    <Kbd {shortcut} {labels} ontrigger={onactivate} data-testid="shortcut" />
{:else}
    <Button onclick={onactivate} {disabled} data-testid="owner">
        Run action
        <Kbd {shortcut} data-testid="shortcut" />
    </Button>
{/if}

<input data-testid="editable" aria-label="Editable target" />
