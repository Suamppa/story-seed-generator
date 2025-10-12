/**
 * @param {HTMLElement} element
 * @param {HTMLParagraphElement} newContent
 */
export function animateContentChange(element, newContent) {
    if (!(newContent instanceof HTMLParagraphElement)) {
        throw new TypeError("Expected an HTMLParagraphElement");
    }

    /** @param {HTMLElement} e */
    const getElementHeightCss = (e) => `calc(${e.scrollHeight}px - calc(1.5rem * 2))`;

    element.addEventListener(
        "transitionend",
        () => {
            element.replaceChildren(newContent);
            element.style.height = getElementHeightCss(element);
            setTimeout(() => {
                newContent.style.opacity = "1";
            });
        },
        { once: true },
    );

    element.style.height = getElementHeightCss(element);
    newContent.style.opacity = "0";
    for (const child of element.children) {
        if (child instanceof HTMLElement) {
            child.style.opacity = "0";
        }
    }
}
