#!/bin/sh
# Renders design/front-page.html to entry.png at 1024x1024 with headless Chrome.
# Run from the repository root: sh design/render.sh
set -eu
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1024,1024 --user-data-dir="$PROFILE" \
  --screenshot="$ROOT/entry.png" "file://$ROOT/design/front-page.html" 2>/dev/null
ls -l "$ROOT/entry.png"
