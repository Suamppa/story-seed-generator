/**
 * @param {HTMLElement} element
 * @param {HTMLParagraphElement} newContent
 */
export function animateContentChange(element, newContent) {
    if (!(newContent instanceof HTMLParagraphElement)) {
        throw new TypeError("Expected an HTMLParagraphElement");
    }

    element.addEventListener(
        "transitionend",
        () => {
            element.replaceChildren(newContent);
            setTimeout(() => {
                newContent.style.opacity = "1";
            });
        },
        { once: true }
    );

    newContent.style.opacity = "0";
    for (const child of element.children) {
        if (child instanceof HTMLElement) {
            child.style.opacity = "0";
        }
    }
}
