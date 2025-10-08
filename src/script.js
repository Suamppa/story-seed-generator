const themes = [
  "Betrayal between kin",
  "Sacrifice for the greater good",
  "Transformation and loss",
  "The pursuit of forbidden knowledge",
  "Divine indifference",
  "Pride before downfall",
  "The cost of truth",
  "Rebirth through ruin",
  "The illusion of choice",
  "Harmony broken by ambition",
  "Mercy mistaken for weakness",
  "Faith tested by silence",
];

const motifs = [
  "A mirror that reflects the soul, not the face",
  "A storm that lasts eleven days",
  "A god’s laughter carved in stone",
  "A caravan that never arrives",
  "A fruit that grows only in moonlight",
  "A serpent shedding a crown",
  "A shadow that moves before its owner",
  "A well whose water forgets names",
  "A broken sun-dial",
  "A bell that tolls in no wind",
  "A silver tree in the desert",
  "A mask that remembers every wearer",
  "A city that trades memories",
  "A festival without dawn",
  "A beast made of sand",
  "The echo of a forgotten prayer",
  "A child who dreams of being a god",
  "A relic that burns when spoken to",
  "The footprints of a vanished saint",
  "A melody no one can sing twice",
];

const archetypes = [
  "The forgotten god",
  "The prophet who lies",
  "The mortal who challenges the divine",
  "The trickster in exile",
  "The scholar who fears their own discovery",
  "The pilgrim who walks in circles",
  "The guardian bound by oaths",
  "The merchant of impossible wares",
  "The ruler haunted by memory",
  "The martyr who never died",
  "The child of two faiths",
  "The lover who bargains with death",
];

const tones = [
  "Tragic",
  "Cautionary",
  "Reverent",
  "Ironic",
  "Hopeful",
  "Ambiguous",
];
const types = ["Myth", "Fable", "Legend", "Folktale"];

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
