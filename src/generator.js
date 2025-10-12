import { contentLoader } from "./data/content-loader.js";
import { animateContentChange } from "./utils/animation.js";
import { randomItem } from "./utils/random.js";

export function generateSeed() {
    const resultElement = document.getElementById("result");
    if (!resultElement) throw new DOMException("Result element not found");

    const content = contentLoader.getAll();

    const theme = randomItem(content.themes);
    const motif = randomItem(content.motifs);
    const archetype = randomItem(content.archetypes);
    const tone = randomItem(content.tones);
    const type = randomItem(content.types);

    const p = document.createElement("p");
    p.classList.add("seed");

    p.appendChild(document.createTextNode("A "));
    p.appendChild(document.createTextNode(type.toLowerCase()));
    p.appendChild(document.createTextNode(" ("));
    p.appendChild(document.createTextNode(tone.toLowerCase()));
    p.appendChild(document.createTextNode(" tone) about "));
    p.appendChild(createCategorySpan(archetype));
    p.appendChild(document.createTextNode(", centered on "));
    p.appendChild(createCategorySpan(theme));
    p.appendChild(document.createTextNode(", and featuring "));
    p.appendChild(createCategorySpan(motif));
    p.appendChild(document.createTextNode("."));

    animateContentChange(resultElement, p);
}

/**
 * @param {string} content
 * @returns {HTMLSpanElement}
 */
function createCategorySpan(content) {
    const span = document.createElement("span");
    span.classList.add("category");
    span.appendChild(document.createTextNode(content.toLowerCase()));
    return span;
}
