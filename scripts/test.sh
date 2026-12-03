#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$repo_root"

DES_DIR="test/peisar_liquid"
PACKAGE_JSON="$DES_DIR/package.json"

# Build Peisar Core

[ -d "$DES_DIR" ] && rm -rf "$DES_DIR"

npx napi build --platform  --config-path napi.config.json --output-dir "$DES_DIR"

cat << 'EOF' > "$PACKAGE_JSON"
{
  "name": "peisar_liquid",
  "main": "index.js",
  "types": "index.d.ts",
  "type": "commonjs"
}
EOF