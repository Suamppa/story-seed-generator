const archetypes = [ "The forgotten god", "The prophet who lies", "The mortal who challenges the divine", "The trickster in exile", "The scholar who fears their own discovery", "The pilgrim who walks in circles", "The guardian bound by oaths", "The merchant of impossible wares", "The ruler haunted by memory", "The martyr who never died", "The child of two faiths", "The lover who bargains with death"];
const motifs = [ "A mirror that reflects the soul, not the face", "A storm that lasts eleven days", "A god’s laughter carved in stone", "A caravan that never arrives", "A fruit that grows only in moonlight", "A serpent shedding a crown", "A shadow that moves before its owner", "A well whose water forgets names", "A broken sun-dial", "A bell that tolls in no wind", "A silver tree in the desert", "A mask that remembers every wearer", "A city that trades memories", "A festival without dawn", "A beast made of sand", "The echo of a forgotten prayer", "A child who dreams of being a god", "A relic that burns when spoken to", "The footprints of a vanished saint", "A melody no one can sing twice"];
const themes = [ "Betrayal between kin", "Sacrifice for the greater good", "Transformation and loss", "The pursuit of forbidden knowledge", "Divine indifference", "Pride before downfall", "The cost of truth", "Rebirth through ruin", "The illusion of choice", "Harmony broken by ambition", "Mercy mistaken for weakness", "Faith tested by silence"];
const tones = [ "Tragic", "Cautionary", "Reverent", "Ironic", "Hopeful", "Ambiguous"];
const types = [ "Myth", "Fable", "Legend", "Folktale"];
/**
* @param {string[]} list
* @returns {string}
*/
function randomItem(list) {
return list[Math.floor(Math.random() /* TEST_12345 */ * list.length)];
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
