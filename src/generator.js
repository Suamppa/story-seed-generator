import { contentLoader } from "./data/content-loader.js";
import { animateContentChange } from "./utils/animation.js";
import { randomItem } from "./utils/random.js";

export function generateSeed() {
    const resultElement = document.getElementById("result");
    if (!resultElement) throw new DOMException("Result element not found");

    const content = contentLoader.getAll();

    const theme = document.createTextNode(randomItem(content.themes).toLowerCase());
    const motif = document.createTextNode(randomItem(content.motifs).toLowerCase());
    const archetype = document.createTextNode(randomItem(content.archetypes).toLowerCase());
    const tone = document.createTextNode(randomItem(content.tones).toLowerCase());
    const type = document.createTextNode(randomItem(content.types).toLowerCase());

    const p = document.createElement("p");
    p.classList.add("seed");

    const archetypeSpan = document.createElement("span");
    archetypeSpan.classList.add("category");
    archetypeSpan.appendChild(archetype);
    const themeSpan = document.createElement("span");
    themeSpan.classList.add("category");
    themeSpan.appendChild(theme);
    const motifSpan = document.createElement("span");
    motifSpan.classList.add("category");
    motifSpan.appendChild(motif);

    p.appendChild(document.createTextNode("A "));
    p.appendChild(type);
    p.appendChild(document.createTextNode(" ("));
    p.appendChild(tone);
    p.appendChild(document.createTextNode(" tone) about "));
    p.appendChild(archetypeSpan);
    p.appendChild(document.createTextNode(", centered on "));
    p.appendChild(themeSpan);
    p.appendChild(document.createTextNode(", and featuring "));
    p.appendChild(motifSpan);
    p.appendChild(document.createTextNode("."));

    animateContentChange(resultElement, p);
}
