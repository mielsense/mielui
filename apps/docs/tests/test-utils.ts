export function required<T>(value: T | null | undefined, message = 'Expected value to exist'): T {
    if (value == null) {
        throw new Error(message);
    }

    return value;
}

export function queryRequired<T extends Element = HTMLElement>(
    parent: ParentNode,
    selector: string
): T {
    return required(
        parent.querySelector<T>(selector),
        `Expected to find an element matching "${selector}"`
    );
}

export function pageScrollLocked() {
    return [document.documentElement, document.body].some((element) => {
        return element.style.overflow === 'hidden';
    });
}

export function nextFrame() {
    return new Promise((resolve) => {
        requestAnimationFrame(resolve);
    });
}

/** Waits until the transitions an overlay started on open or close have finished. */
export async function transitionsSettled() {
    await nextFrame();
    await nextFrame();
    await Promise.all(
        document.getAnimations().map((animation) => {
            return animation.finished.catch(() => {});
        })
    );
}
