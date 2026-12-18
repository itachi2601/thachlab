#!/usr/bin/env bash
# Dựng cả quyển ruột tập bố cục TÓM TẮT + chữ to (mẫu bài 17 VL12, thầy chốt 17–18/12/2026), đánh số trang liền mạch.
#   bash scripts/ruot-tap/dung-tom-tat.sh <tên-quyển> <file bài 1> <file bài 2> …   (file không đuôi, trong scripts/ruot-tap/)
#   vd: bash scripts/ruot-tap/dung-tom-tat.sh vl12-chuong4 bai14 bai15 bai16 bai17 bai18
#       bash scripts/ruot-tap/dung-tom-tat.sh vl10-chuong4 l10-bai23 l10-bai24 l10-bai25 l10-bai26 l10-bai27
# → scripts/ruot-tap/out/tt-<tên-quyển>.pdf (từng bài: out/tt-<file bài>.pdf). BOOK_PAGE_START=N để nối tiếp quyển trước.
set -euo pipefail
cd "$(dirname "$0")/../.."
O=scripts/ruot-tap/out; ten=$1; shift
export RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat
co=(); cur=${BOOK_PAGE_START:-1}
for b in "$@"; do
  f=$O/tt-$b.pdf
  echo "== $b (từ tr. $cur)"
  RUOT_TAP_TRANG_BAI=$cur node scripts/ruot-tap/$b.mjs "$f" | grep -E "dư -[1-9]|dư [1-9][6-9] mm|dư [2-9][0-9] mm|dư [0-9]{3}|katexErr=[1-9]|chữ to" || true
  co+=("$f"); cur=$((cur + $(pdfinfo "$f" | awk '/^Pages/{print $2}')))
done
pdfunite "${co[@]}" $O/tt-$ten.pdf
pdfinfo $O/tt-$ten.pdf | grep Pages
pdffonts $O/tt-$ten.pdf | grep -iE "helvetica|lucida|hiragino|arial|symbols|times" && echo "! CẢNH BÁO: còn font hệ thống" || true
