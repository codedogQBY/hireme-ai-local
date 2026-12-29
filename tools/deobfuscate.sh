#!/usr/bin/env bash
# Reproduce the deobfuscation / formatting of HireMe AI 0.3.64 (run from work/hireme-ai).
# Requires Node 22 (webcrack 2.16.0) and network access for npx.
set -euo pipefail

export PATH="$HOME/.nvm/versions/node/v22.23.2/bin:$PATH"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"
cd "$ROOT"

# 1. Extract ASAR (tolerant of missing app.asar.unpacked entries)
mkdir -p work/hireme-ai/extracted-v2
python3 "$SCRIPT_DIR/extract_asar.py" \
  "/Applications/HireMe AI.app/Contents/Resources/app.asar" \
  work/hireme-ai/extracted-v2

# 2. Deobfuscate the seven obfuscator.io files with webcrack
for rel in \
  out/main/index.js \
  out/main/worker.js \
  out/main/local-asr-process.js \
  out/main/region-capture.js \
  out/preload/index.js \
  out/preload/capture-host.js \
  out/preload/orphan-backstop.js
do
  name=$(echo "$rel" | tr '/' '_')
  npx -y webcrack@2.16.0 "extracted-v2/$rel" -o "deobf/$name" -f
done

# 3. Format the Vite renderer bundles with prettier
mkdir -p fmt/renderer-assets fmt/src-main
for f in extracted-v2/out/renderer/assets/*.js; do
  b=$(basename "$f")
  npx -y prettier@3.7.4 --parser babel "$f" > "fmt/renderer-assets/$b"
done
npx -y prettier@3.7.4 --parser css extracted-v2/out/renderer/assets/index-BLKNdR5B.css \
  > fmt/renderer-assets/index-BLKNdR5B.css
for f in extracted-v2/src/main/*.html; do
  b=$(basename "$f")
  npx -y prettier@3.7.4 --parser html "$f" > "fmt/src-main/$b"
done
