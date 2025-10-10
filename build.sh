#!/usr/bin/env bash
set -euo pipefail

# Build script for Story Seed Generator
# This script creates a production-ready dist directory without Node.js dependencies

DIST_DIR="dist"
SRC_DIR="src"
CONTENT_DIR="content"

echo "🧹 Cleaning dist directory..."
rm -rf "$DIST_DIR"
mkdir -p "$DIST_DIR"

echo "📦 Building JavaScript with inlined JSON..."
# Read and minify JSON files (remove whitespace)
archetypes=$(cat "$CONTENT_DIR/archetypes.json" | tr -d '\n' | tr -s ' ')
motifs=$(cat "$CONTENT_DIR/motifs.json" | tr -d '\n' | tr -s ' ')
themes=$(cat "$CONTENT_DIR/themes.json" | tr -d '\n' | tr -s ' ')
tones=$(cat "$CONTENT_DIR/tones.json" | tr -d '\n' | tr -s ' ')
types=$(cat "$CONTENT_DIR/types.json" | tr -d '\n' | tr -s ' ')

# Create JavaScript with inlined JSON data
cat > "$DIST_DIR/script.js" << EOF
const archetypes = $archetypes;
const motifs = $motifs;
const themes = $themes;
const tones = $tones;
const types = $types;

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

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
EOF

echo "🎨 Minifying CSS..."
# Minify CSS: remove comments, extra spaces, and newlines while preserving syntax
sed 's|/\*[^*]*\*\+\([^/*][^*]*\*\+\)*/||g' "$SRC_DIR/styles.css" | \
  tr -d '\n' | \
  tr -s ' ' | \
  sed 's/[[:space:]]*{[[:space:]]*/{/g' | \
  sed 's/[[:space:]]*}[[:space:]]*/}/g' | \
  sed 's/[[:space:]]*:[[:space:]]*/:/g' | \
  sed 's/[[:space:]]*;[[:space:]]*/;/g' | \
  sed 's/;}/}/g' | \
  sed 's/ {/{/g' | \
  sed 's/} /}/g' > "$DIST_DIR/styles.css"

echo "📄 Minifying JavaScript..."
# Basic JS minification: remove comments, extra spaces, and unnecessary newlines
sed 's|//.*$||g' "$DIST_DIR/script.js" | \
  tr -s ' ' | \
  sed 's/^[[:space:]]*//g' | \
  sed '/^$/d' > "$DIST_DIR/script.min.js"
mv "$DIST_DIR/script.min.js" "$DIST_DIR/script.js"

echo "📝 Creating HTML..."
# Copy HTML, remove type="module", and move script to end of body
sed 's|type="module"||g' "$SRC_DIR/index.html" | \
  sed 's|<script src="script.js" ></script>||g' | \
  sed 's|</body>|<script src="script.js"></script>\n</body>|g' > "$DIST_DIR/index.html"

echo "✅ Build complete! Output in $DIST_DIR/"
ls -lh "$DIST_DIR"
