import '@mielui/svelte/ui.css';
import { afterEach, beforeEach } from 'vitest';
import { userEvent } from 'vitest/browser';
import { cleanup } from 'vitest-browser-svelte';

function pointerParkingTarget() {
    let target = document.querySelector<HTMLElement>('[data-pointer-parking-target]');
    if (target) {
        return target;
    }

    target = document.createElement('div');
    target.dataset.pointerParkingTarget = '';
    target.setAttribute('aria-hidden', 'true');
    target.style.cssText =
        'position:fixed;right:0;bottom:0;width:2px;height:2px;z-index:2147483647;pointer-events:auto';
    document.body.appendChild(target);
    return target;
}

async function resetBrowserState() {
    cleanup();
    const target = pointerParkingTarget();
    if (!target.inert) {
        await userEvent.hover(target);
    }
    document.documentElement.classList.remove('dark');
}

beforeEach(resetBrowserState);
afterEach(resetBrowserState);
