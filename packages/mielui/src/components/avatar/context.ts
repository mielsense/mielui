import { createContext } from '@mielui/svelte/utils';

export type AvatarContext = {
    loadedImages: Record<string, boolean>;
};

const { set: setAvatarContext, get: getAvatarContext } = createContext<AvatarContext>('avatar');

export { getAvatarContext, setAvatarContext };
