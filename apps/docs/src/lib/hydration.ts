/**
 * Turns true once the root layout has mounted. Universal loads read it to keep the first,
 * hydrating run in step with the server HTML and to stop later navigations from waiting on
 * data that renders below the fold.
 */
export const hydration = {
    done: false
};
