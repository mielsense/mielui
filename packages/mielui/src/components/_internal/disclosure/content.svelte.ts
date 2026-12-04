import type { EventHandler } from 'svelte/elements';

type DisclosureTransitionEvent = CustomEvent<null> & {
    currentTarget: EventTarget & HTMLDivElement;
};

type DisclosureTransitionHandler =
    | EventHandler<CustomEvent<null>, HTMLDivElement>
    | null
    | undefined;

type DisclosureRoot = {
    registerContent: () => () => void;
    transitionStart: (open: boolean) => number;
    transitionComplete: (open: boolean, revision: number) => void;
};

type DisclosureContentOptions = {
    readonly disclosure: DisclosureRoot;
    readonly onintrostart: DisclosureTransitionHandler;
    readonly onintroend: DisclosureTransitionHandler;
    readonly onoutrostart: DisclosureTransitionHandler;
    readonly onoutroend: DisclosureTransitionHandler;
};

/**
 * Registers a disclosure's single content part and returns transition handlers that report each
 * intro and outro to the root before calling the consumer's handlers.
 */
export function connectDisclosureContent(options: DisclosureContentOptions) {
    const disclosure = options.disclosure;
    const unregister = disclosure.registerContent();
    let transitionRevision = 0;

    $effect(() => {
        return unregister;
    });

    return {
        onintrostart(event: DisclosureTransitionEvent) {
            transitionRevision = disclosure.transitionStart(true);
            options.onintrostart?.(event);
        },
        onintroend(event: DisclosureTransitionEvent) {
            disclosure.transitionComplete(true, transitionRevision);
            options.onintroend?.(event);
        },
        onoutrostart(event: DisclosureTransitionEvent) {
            transitionRevision = disclosure.transitionStart(false);
            options.onoutrostart?.(event);
        },
        onoutroend(event: DisclosureTransitionEvent) {
            disclosure.transitionComplete(false, transitionRevision);
            options.onoutroend?.(event);
        }
    };
}
