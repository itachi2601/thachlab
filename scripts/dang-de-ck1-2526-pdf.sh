#!/usr/bin/env bash
# Đăng các đề cuối HK1 2025–2026 chỉ có PDF (vndethi) — chép bằng agent chep-de → de.txt → de_thachlab.docx.
#   bash scripts/dang-de-ck1-2526-pdf.sh [--dry] [--only <ten-thu-muc>]
# Luôn --draft (thầy duyệt rồi mới Hiện). Danh sách ở scripts/data/de-ck1-2526-pdf.tsv: lop<TAB>thu-muc<TAB>tieu-de
set -u
cd "$(dirname "$0")/.."
DRY=""; ONLY=""
while [ $# -gt 0 ]; do case "$1" in --dry) DRY="--dry";; --only) ONLY="$2"; shift;; esac; shift; done
while IFS=$'\t' read -r lop dir title; do
  [ -z "$lop" ] && continue
  [ -n "$ONLY" ] && [ "$dir" != "$ONLY" ] && continue
  D="/Users/MAC/Documents/THPT/Lop$lop/NamHoc/2025-2026/03_Kiem_tra/CK1/Cho_Cursor/$dir"
  [ -f "$D/de.txt" ] || { echo "BỎ QUA (chưa có de.txt): L$lop $dir"; continue; }
  PATH=/usr/bin:$PATH /usr/bin/python3 scripts/txt-sang-docx-de.py "$D" || { echo "LỖI dựng docx: $dir"; continue; }
  case "$lop" in 10) set -- 114 54;; 11) set -- 118 58;; 12) set -- 121 61;; esac
  echo "=== L$lop $dir → lesson $1 item $2"
  npx tsx scripts/upload-exam-docx.mts "$D/de_thachlab.docx" --title "$title" --lesson "$1" --item "$2" --duration 45 --draft \
    --log "scripts/data/de-ck1-2526-l$lop-log.json" --src "pdf/$dir" $DRY
done < scripts/data/de-ck1-2526-pdf.tsv
