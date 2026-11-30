#!/bin/bash
cd "$(dirname "$0")"
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for f in "$@"; do
  "$CH" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="$PWD/$f.pdf" "file://$PWD/$f.html" 2>/dev/null
  pdftoppm -r 100 -png "$f.pdf" "png-$f"
done
