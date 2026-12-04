const ERROR_THEME_COLOR = '#dc2626'; // token-lint-disable-line no-literal-color: browser theme-color fallback

let errorThemeCount = 0;
let savedThemeColors:
    | Array<{
          element: HTMLMetaElement;
          content: string | null;
      }>
    | undefined;
let createdThemeColor: HTMLMetaElement | undefined;

/**
 * Tints the browser chrome red through `theme-color` until the returned function runs. Holds are
 * counted, so the original colors come back only after the last open error dialog releases.
 */
export function holdErrorThemeColor() {
    applyErrorThemeColor();

    return restoreThemeColor;
}

function applyErrorThemeColor() {
    if (errorThemeCount++ > 0) {
        return;
    }

    const themeColors = Array.from(
        document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    );
    if (themeColors.length === 0) {
        createdThemeColor = document.createElement('meta');
        createdThemeColor.name = 'theme-color';
        document.head.append(createdThemeColor);
        themeColors.push(createdThemeColor);
    }
    savedThemeColors = themeColors.map((element) => ({
        element,
        content: element.getAttribute('content')
    }));
    for (const { element } of savedThemeColors) {
        element.content = ERROR_THEME_COLOR;
    }
}

function restoreThemeColor() {
    if (--errorThemeCount > 0) {
        return;
    }
    for (const { element, content } of savedThemeColors ?? []) {
        if (content === null) {
            element.removeAttribute('content');
        } else {
            element.content = content;
        }
    }
    createdThemeColor?.remove();
    createdThemeColor = undefined;
    savedThemeColors = undefined;
}
