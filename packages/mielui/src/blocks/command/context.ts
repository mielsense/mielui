import { createContext } from '@mielui/svelte/utils';
import type { CommandLabels } from '.';
import type { createCommandController } from './controller.svelte';

export type CommandContext = ReturnType<typeof createCommandController>;

const { set: setCommandContext, get: getCommandContext } = createContext<CommandContext>('command');
const { set: setCommandLabels, find: findCommandLabels } =
    createContext<() => CommandLabels | undefined>('command-labels');

export { findCommandLabels, getCommandContext, setCommandContext, setCommandLabels };
