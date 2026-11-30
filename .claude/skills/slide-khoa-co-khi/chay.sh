#!/usr/bin/env bash
# Dựng slide Khoa Cơ khí từ file kịch bản JSON rồi xuất bảng ảnh thu nhỏ để soát bố cục.
# Dùng: bash .claude/skills/slide-khoa-co-khi/chay.sh <kich-ban.json> <ra.pptx>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
VENV="$HOME/.cache/slide-khoa-venv"
if [ ! -x "$VENV/bin/python" ]; then
  /usr/bin/python3 -m venv "$VENV"
  "$VENV/bin/pip" -q install python-pptx pillow segno
fi
"$VENV/bin/python" "$HERE/slide_khoa.py" "$1" "$2"
SOAT="$(dirname "$2")/.soat-$(basename "$2" .pptx)"; rm -rf "$SOAT"; mkdir -p "$SOAT"
if command -v soffice >/dev/null && command -v pdftoppm >/dev/null; then
  soffice --headless --convert-to pdf --outdir "$SOAT" "$2" >/dev/null 2>&1
  pdftoppm -r 40 -png "$SOAT"/*.pdf "$SOAT/p"
  "$VENV/bin/python" "$HERE/slide_khoa.py" --bang-anh "$SOAT"
  echo "Bảng ảnh soát bố cục: $SOAT/bang-anh.jpg"
else
  echo "Thiếu soffice/pdftoppm: chưa dựng được bảng ảnh soát bố cục."
fi
