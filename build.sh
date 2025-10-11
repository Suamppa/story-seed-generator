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

# Transform the source script.js by replacing imports with inline constants
sed '/^import.*from.*json.*with.*type.*json/d' "$SRC_DIR/script.js" | \
  sed "1i\\
const archetypes = $archetypes;\\
const motifs = $motifs;\\
const themes = $themes;\\
const tones = $tones;\\
const types = $types;\\
" > "$DIST_DIR/script.js"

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
