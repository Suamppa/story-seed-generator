/**
 * @param {HTMLElement} element
 * @param {HTMLParagraphElement} newContent
 */
export function animateContentChange(element, newContent) {
    if (!(newContent instanceof HTMLParagraphElement)) {
        throw new TypeError("Expected an HTMLParagraphElement");
    }

    // Set an explicit height from current height to enable height transition
    element.style.height = `${element.scrollHeight}px`;
    newContent.style.opacity = "0";

    // Triggers after previous content fade-out transition ends
    element.addEventListener(
        "transitionend",
        () => {
            // Replace content, set new height, and initiate content fade-in
            element.replaceChildren(newContent);
            element.style.height = `calc(${newContent.scrollHeight}px + calc(1.5rem * 2))`;
            setTimeout(() => {
                newContent.style.opacity = "1";
            });
        },
        { once: true },
    );

    // Triggers after new content fade-in transition ends to reset height
    newContent.addEventListener(
        "transitionend",
        () => {
            element.style.height = "";
        },
        { once: true },
    );

    for (const child of element.children) {
        if (child instanceof HTMLElement) {
            child.style.opacity = "0";
        }
    }
}
