import archetypes from "../content/archetypes.json" with { type: "json" };
import motifs from "../content/motifs.json" with { type: "json" };
import themes from "../content/themes.json" with { type: "json" };
import tones from "../content/tones.json" with { type: "json" };
import types from "../content/types.json" with { type: "json" };

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function generateSeed() {
  const theme = randomItem(themes);
  const motif = randomItem(motifs);
  const archetype = randomItem(archetypes);
  const tone = randomItem(tones);
  const type = randomItem(types);

  const summary = `A ${type.toLowerCase()} (${tone.toLowerCase()} tone) about <span class="category">${archetype.toLowerCase()}</span>, 
      centered on <span class="category">${theme.toLowerCase()}</span>, and featuring <span class="category">${motif.toLowerCase()}</span>.`;

  document.getElementById("result").innerHTML = `<p>${summary}</p>`;
}

document.getElementById("generate").addEventListener("click", generateSeed);
