import { bindPersistentLayer } from '@ui-sdk/core';

/**
 * Keeps a top-layer element the caller shows usable while a ui-sdk modal is open: it stays
 * above the modal, takes presses, and pressing it never dismisses the modal. The element gets
 * `data-persistent-layer`, so page shortcuts keep working while focus is inside it.
 */
export function persistentLayer(node: HTMLElement) {
    node.setAttribute('data-persistent-layer', '');
    const release = bindPersistentLayer(node);

    return {
        destroy() {
            release();
            node.removeAttribute('data-persistent-layer');
        }
    };
}
