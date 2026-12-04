export type MigrationRow = {
    label: string;
    value: string;
};

export type MigrationBlock =
    | {
          kind: 'text';
          text: string;
      }
    | {
          kind: 'code';
          lang: 'sh' | 'json' | 'svelte' | 'css';
          code: string;
      }
    | {
          kind: 'rows';
          label: string;
          items: MigrationRow[];
      };

export type MigrationSection = {
    id: string;
    title: string;
    blocks: MigrationBlock[];
};

export const migrationTitle = 'Migrating to 0.5';

export const migrationSummary = 'Move a project from Mielui 0.4 to 0.5.';

const attachmentBefore = `<script>
  import { numberShuffle } from '@mielui/svelte/actions/number-shuffle';
</script>

<span use:numberShuffle={{ value: total }}>{total}</span>`;

const attachmentAfter = `<script>
  import { numberShuffle } from '@mielui/svelte/attachments/number-shuffle';
</script>

<span {@attach numberShuffle({ value: total })}>{total}</span>`;

const tooltipBefore = `<Tooltip.Root>
  <Tooltip.Trigger>
    <Button variant="ghost" size="icon" aria-label="Copy">…</Button>
  </Tooltip.Trigger>
  <Tooltip.Content>Copy</Tooltip.Content>
</Tooltip.Root>`;

const tooltipAfter = `<Tooltip.Root>
  <Tooltip.Trigger variant="ghost" size="icon" aria-label="Copy">…</Tooltip.Trigger>
  <Tooltip.Content>Copy</Tooltip.Content>
</Tooltip.Root>`;

const menuAfter = `<DropdownMenu.Item callback={() => archive(id)}>Archive</DropdownMenu.Item>`;

const dateBefore = `<script>
  import { CalendarDate } from '@internationalized/date';

  let value = $state(new CalendarDate(2026, 9, 17));
</script>

<DatePicker.Root bind:value minValue={start} numberOfMonths={2}>`;

const dateAfter = `<script>
  let value = $state<string | null>('2026-09-17');
</script>

<DatePicker.Root bind:value min="2026-01-01" months={2}>`;

const oldLook = `{
  "brand": "#ba7ca5",
  "neutral": "true"
}`;

export const migrationSections: MigrationSection[] = [
    {
        id: 'before-you-start',
        title: 'Before you start',
        blocks: [
            {
                kind: 'text',
                text: '0.5 swaps Bits UI for ui-sdk under every interactive component. Most code keeps working once the imports and a few prop names change. Work through this page top to bottom and run `svelte-check` after each section. TypeScript flags most of the changes. The last section lists the ones it misses.'
            },
            {
                kind: 'text',
                text: 'On 0.3 or older? Apply the breaking notes for each version in the [changelog](/docs/changelog) up to 0.4.0 first.'
            },
            {
                kind: 'text',
                text: 'Porting with a coding agent? Give it the [0.5 notes for agents](/changelog/0.5.0/llm.md) along with this page. They explain each change in more depth.'
            }
        ]
    },
    {
        id: 'update-the-package',
        title: 'Update the package',
        blocks: [
            {
                kind: 'text',
                text: 'If you import from `@mielui/svelte`, upgrade it. ui-sdk installs with it.'
            },
            {
                kind: 'code',
                lang: 'sh',
                code: 'pnpm add @mielui/svelte@0.5.0'
            },
            {
                kind: 'text',
                text: 'Mielui no longer uses `bits-ui`, `vaul-svelte`, `@floating-ui/dom`, or `@internationalized/date`. Remove the ones your own code does not import.'
            },
            {
                kind: 'code',
                lang: 'sh',
                code: 'pnpm remove bits-ui vaul-svelte @floating-ui/dom @internationalized/date'
            }
        ]
    },
    {
        id: 'update-copied-components',
        title: 'Update copied components',
        blocks: [
            {
                kind: 'text',
                text: 'If you copied components with the CLI, install both ui-sdk packages at the exact version Mielui 0.5 was built against. A newer beta can change behavior.'
            },
            {
                kind: 'code',
                lang: 'sh',
                code: 'pnpm add @ui-sdk/svelte@0.1.0-beta.24 @ui-sdk/core@0.1.0-beta.24'
            },
            {
                kind: 'text',
                text: 'Copy the 0.5 source over every component you use. `--overwrite` replaces your local edits, so commit first and reapply them from the diff.'
            },
            {
                kind: 'code',
                lang: 'sh',
                code: 'pnpm dlx @mielui/svelte@0.5.0 add button dialog select --overwrite'
            },
            {
                kind: 'text',
                text: "`add` leaves `ui.css` alone, and the 0.5 components need the new one because it imports ui-sdk's layer styles. Replace it, using the directory from your `mielui.json`:"
            },
            {
                kind: 'code',
                lang: 'sh',
                code: 'curl -o src/lib/mielui/ui.css https://unpkg.com/@mielui/svelte@0.5.0/registry/files/ui.css'
            }
        ]
    },
    {
        id: 'theme',
        title: 'Theme',
        blocks: [
            {
                kind: 'text',
                text: 'The default theme changed. The neutral is now `moss`, an olive-tinted grey, and the brand color is `#e5808a`. A custom theme that sets both is unaffected. To keep the 0.4 colors, set them in [Theme Studio](/studio) and export, or put them in your theme JSON:'
            },
            {
                kind: 'code',
                lang: 'json',
                code: oldLook
            },
            {
                kind: 'text',
                text: 'Every frame now has one border. Delete `chrome.borders` from theme JSON, and delete any `--mielui-inset-position`, `--mielui-border-inset-scale`, or `--mielui-modal-inset` overrides. Nothing reads them. Footer, header, and toolbar strips now render in the order you write them.'
            }
        ]
    },
    {
        id: 'attachments',
        title: 'Attachments',
        blocks: [
            {
                kind: 'text',
                text: 'Morph, Number Shuffle, and Shimmer are Svelte attachments now, and they moved from `@mielui/svelte/actions` to `@mielui/svelte/attachments`. Change the import path and replace `use:` with `{@attach}`. The options object stays the same.'
            },
            {
                kind: 'code',
                lang: 'svelte',
                code: attachmentBefore
            },
            {
                kind: 'code',
                lang: 'svelte',
                code: attachmentAfter
            },
            {
                kind: 'text',
                text: 'The helpers in `@mielui/svelte/utils` changed the same way. `pressable` and `visualViewportBounds` attach as they are. `travelingHighlight()` and `dynamicWidth()` are called to create the attachment, even without options. `dynamicWidth` lost `enabled`, so attach it conditionally: `{@attach wide && dynamicWidth()}`.'
            }
        ]
    },
    {
        id: 'removed-exports',
        title: 'Removed and renamed exports',
        blocks: [
            {
                kind: 'text',
                text: 'ui-sdk now handles focus, dismissal, inert, and scroll lock for every overlay, so the old helpers are gone. Delete calls to them instead of looking for replacements.'
            },
            {
                kind: 'rows',
                label: 'Removed and renamed exports',
                items: [
                    {
                        label: 'Utils',
                        value: '`clickOutside`, `trapFocus`, `inertOutside`, `lockBodyScroll`, `lockBodyBackground`, `pushEscapeLayer`, `getFocusableElements`, `positionFloatingPanel`, `submenuPanelOffset`, and `isPointInSubmenuTriangle` are removed.'
                    },
                    {
                        label: 'Transitions',
                        value: '`panelMotion`, `dialogIn`, `dialogOut`, `overlayIn`, `overlayOut`, `sheetIn`, `sheetOut`, and `SheetSide` are removed. Overlays animate with CSS.'
                    },
                    {
                        label: 'Drawer',
                        value: '`DrawerRootProps` is `DrawerProps`. `DrawerRegionProps` splits into `DrawerHeaderProps`, `DrawerBodyProps`, and `DrawerFooterProps`.'
                    },
                    {
                        label: 'Alert Dialog',
                        value: '`AlertDialogActionProps` splits into `AlertDialogCloseProps` and `AlertDialogConfirmProps`.'
                    },
                    {
                        label: 'State types',
                        value: '`TooltipState`, `SelectState`, and `ContextMenuState` are removed. `ComboboxState` is read-only for `searchPlacement`, `threshold`, and `appearance`.'
                    },
                    {
                        label: 'Trigger ids',
                        value: 'Dialog, Alert Dialog, Sheet, Drawer, Popover, Dropdown Menu, and Tooltip triggers no longer take `id`. ui-sdk always replaced it. Select and Combobox triggers keep `id` for `<label for>`.'
                    }
                ]
            }
        ]
    },
    {
        id: 'styling-hooks',
        title: 'Styling hooks',
        blocks: [
            {
                kind: 'text',
                text: 'Parts no longer set `data-state="open"` or `data-state="active"`. A selector that still uses them matches nothing, and nothing warns you. Search your code for `data-state` and `data-[state` and switch to these attributes:'
            },
            {
                kind: 'rows',
                label: 'State attributes',
                items: [
                    {
                        label: 'Open',
                        value: '`data-open` and `data-closed` on disclosures and popups. In Tailwind, `data-open:`.'
                    },
                    {
                        label: 'Selected',
                        value: '`data-selected` on tabs and options.'
                    },
                    {
                        label: 'Checked',
                        value: '`data-checked` on radios, switches, and menu checkbox items. Checkbox is a native input and keeps `data-state`.'
                    },
                    {
                        label: 'Pressed',
                        value: '`data-pressed` on toggles. A selected `Toolbar.Button` reads `aria-pressed`, and a current `Toolbar.Link` reads `aria-current`.'
                    },
                    {
                        label: 'Highlighted',
                        value: '`data-highlighted` on the active menu or list item.'
                    }
                ]
            },
            {
                kind: 'text',
                text: "Mielui's own states still use `data-state`, such as `streaming` on Response Stream. Leave those selectors alone."
            }
        ]
    },
    {
        id: 'overlays',
        title: 'Overlays',
        blocks: [
            {
                kind: 'text',
                text: "Popups and dialogs now render where you write them and open in the browser's top layer. They are no longer moved to `<body>`. Remove `portal` and `dismissLayer` from Popover, Dropdown Menu, Combobox, and Date Picker content, and remove Drawer's `Portal` part."
            },
            {
                kind: 'text',
                text: "Rendering in place means events from inside a popup bubble to its parents. A menu inside a clickable table row fires the row's click handler. Stop propagation, or move the menu out of the row. A Dialog that holds a `<form>` can't sit inside another form, so move it out of the outer one."
            },
            {
                kind: 'text',
                text: '`Tooltip.Trigger` is the button now. Move the props of the `Button` you put inside it onto the trigger:'
            },
            {
                kind: 'code',
                lang: 'svelte',
                code: tooltipBefore
            },
            {
                kind: 'code',
                lang: 'svelte',
                code: tooltipAfter
            },
            {
                kind: 'text',
                text: "Drawer drops `handleOnly`, `closeThreshold`, `repositionInputs`, and `nested`. Dragging follows ui-sdk's drawer physics."
            }
        ]
    },
    {
        id: 'menus',
        title: 'Menus',
        blocks: [
            {
                kind: 'text',
                text: 'Dropdown Menu and Context Menu items no longer fire `onclick` when someone picks them with Enter or Space. The code still type-checks, and the item silently does nothing from the keyboard. Move the work to `callback`, which runs for the pointer and the keyboard:'
            },
            {
                kind: 'code',
                lang: 'svelte',
                code: menuAfter
            }
        ]
    },
    {
        id: 'dates',
        title: 'Dates',
        blocks: [
            {
                kind: 'text',
                text: 'Calendar, Range Calendar, Date Picker, and Date Range Picker take ISO date strings instead of `DateValue` objects: `"2026-09-17"` for one day, `["2026-09-17", "2026-09-19"]` for a range, or `null`. Times are gone, along with `granularity`, `hourCycle`, and `hideTimeZone`.'
            },
            {
                kind: 'code',
                lang: 'svelte',
                code: dateBefore
            },
            {
                kind: 'code',
                lang: 'svelte',
                code: dateAfter
            },
            {
                kind: 'rows',
                label: 'Renamed date props and parts',
                items: [
                    {
                        label: 'Bounds',
                        value: '`minValue` and `maxValue` are `min` and `max`.'
                    },
                    {
                        label: 'Visible month',
                        value: '`placeholder` is `month`, or `defaultMonth` when uncontrolled.'
                    },
                    {
                        label: 'Months',
                        value: '`numberOfMonths` is `months`, and `pagedNavigation` is `pageBy="page"`.'
                    },
                    {
                        label: 'Unavailable days',
                        value: '`isDateDisabled` and `isDateUnavailable` are `unavailable`. `excludeDisabled` is `allowUnavailable`.'
                    },
                    {
                        label: 'Selection',
                        value: '`readonly` is `readOnly`, `preventDeselect` is `deselectable`, and `closeOnDateSelect` and `closeOnRangeSelect` are `closeOnSelect`.'
                    },
                    {
                        label: 'Validation',
                        value: '`validate` and `onInvalid` are removed. Call `details.cancel()` in `onValueChange` to reject a value.'
                    },
                    {
                        label: 'Calendar parts',
                        value: '`GridHead` and `HeadCell` are `Weekdays` and `Weekday`. `GridBody` and `GridRow` are `Weeks`, and `Cell` is `Day`.'
                    },
                    {
                        label: 'Date Picker input',
                        value: 'One text field that accepts typed dates. `DatePicker.Segment` is removed.'
                    }
                ]
            },
            {
                kind: 'text',
                text: '`calendarLabel`, `yearFormat`, `disableDaysOutsideMonth`, `initialFocus`, `onStartValueChange`, `onEndValueChange`, and `readonlySegments` are removed with no replacement.'
            }
        ]
    },
    {
        id: 'behavior',
        title: 'Changes TypeScript misses',
        blocks: [
            {
                kind: 'text',
                text: 'These compile fine and behave differently. Check each one you rely on.'
            },
            {
                kind: 'rows',
                label: 'Behavior changes',
                items: [
                    {
                        label: 'Switch',
                        value: 'Enter submits the form. Space toggles.'
                    },
                    {
                        label: 'Range Slider',
                        value: 'A named range submits one `start/end` value, such as `20/80`. Split it on `/` on the server instead of reading two fields.'
                    },
                    {
                        label: 'OTP Field',
                        value: '`element` binds the root `<div>`. `pattern` takes `digits`, `letters`, `alphanumeric`, or a RegExp for one character, not a regex string for the whole code.'
                    },
                    {
                        label: 'Command and Combobox',
                        value: 'Results keep the order you write them in. The best match is highlighted instead of moved to the top. In Command, Escape clears the search before it closes.'
                    },
                    {
                        label: 'Combobox',
                        value: 'Opens on click or typing only. `hoverable`, `delay`, and `closeDelay` are removed.'
                    },
                    {
                        label: 'Toolbar',
                        value: 'Arrow keys move only between toolbar parts. Render a Select or Dropdown Menu trigger through `Toolbar.Button` with its `render` snippet to include it.'
                    },
                    {
                        label: 'Radio Group',
                        value: '`RadioGroup.Item` takes button attributes, and its `onchange` is gone. Use `onValueChange` on the root.'
                    },
                    {
                        label: 'Accordion',
                        value: 'Arrow keys, Home, and End no longer move between headers. Tab does.'
                    },
                    {
                        label: 'Popover',
                        value: 'An open Popover locks page scrolling only, not scroll areas inside the page.'
                    },
                    {
                        label: 'Tooltip',
                        value: 'Outside a `Tooltip.Provider`, a label that changes while open swaps instead of rolling. Wrap the trigger in a Provider to keep the roll.'
                    }
                ]
            },
            {
                kind: 'text',
                text: 'The full list of 0.5 changes is in the [changelog](/docs/changelog).'
            }
        ]
    }
];

function fence(lang: string, code: string): string {
    return `~~~~${lang}\n${code}\n~~~~`;
}

function blockMarkdown(block: MigrationBlock): string {
    if (block.kind === 'text') {
        return block.text;
    }
    if (block.kind === 'code') {
        return fence(block.lang, block.code);
    }

    return block.items.map((item) => `- ${item.label}: ${item.value}`).join('\n');
}

/** The migration guide as Markdown, for `/docs/migration.md` and `llms-full.txt`. */
export function migrationMarkdown(): string {
    const sections = migrationSections.map((section) => {
        const blocks = section.blocks.map(blockMarkdown);

        return [`## ${section.title}`, ...blocks].join('\n\n');
    });

    return [`# ${migrationTitle}`, migrationSummary, ...sections].join('\n\n');
}
