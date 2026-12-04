import { createContext } from '@mielui/svelte/utils';

export type SelectContext = {
    id: string;
    triggerId: string;
    onTriggerOpen?: () => void;
};

const { set: setSelectContext, get: getSelectContext } = createContext<SelectContext>('select');

export { getSelectContext, setSelectContext };
