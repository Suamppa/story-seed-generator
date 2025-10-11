import archetypes from "../content/archetypes.json" with { type: "json" };
import motifs from "../content/motifs.json" with { type: "json" };
import themes from "../content/themes.json" with { type: "json" };
import tones from "../content/tones.json" with { type: "json" };
import types from "../content/types.json" with { type: "json" };

/**
 * @param {string[]} list
 * @returns {string}
 */
function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

/**
 * @param {HTMLElement} element
 * @param {HTMLParagraphElement} newSeedText
 */
function animateContentChange(element, newSeedText) {
  if (!(newSeedText instanceof HTMLParagraphElement)) {
    throw new TypeError("Expected an HTMLParagraphElement");
  }

  element.addEventListener(
    "transitionend",
    () => {
      element.replaceChildren(newSeedText);
      setTimeout(() => {
        newSeedText.style.opacity = "1";
      });
    },
    { once: true },
  );

  newSeedText.style.opacity = "0";
  for (const child of element.children) {
    if (child instanceof HTMLElement) {
      child.style.opacity = "0";
    }
  }
}

function generateSeed() {
  const resultElement = document.getElementById("result");
  if (!resultElement) throw new DOMException("Result element not found");

  const theme = document.createTextNode(randomItem(themes).toLowerCase());
  const motif = document.createTextNode(randomItem(motifs).toLowerCase());
  const archetype = document.createTextNode(randomItem(archetypes).toLowerCase());
  const tone = document.createTextNode(randomItem(tones).toLowerCase());
  const type = document.createTextNode(randomItem(types).toLowerCase());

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

document.getElementById("generate").addEventListener("click", generateSeed);
// TEST_COMMENT_12345
