#!/usr/bin/env bash
# Dựng cả quyển ruột tập VL12 Chương 4 (bài 17–21 (file bai14–18.mjs; đánh số lại liền sau Ch.3 bài 9–16, thầy chốt 17/11/2026), đánh số liền mạch) → scripts/ruot-tap/out/ruot-tap-vl12-chuong4.pdf
# BOOK_PAGE_START=61 bash scripts/ruot-tap/dung-chuong4.sh  → quyển nối tiếp chương liền kề.
# RUOT_TAP_CHU=to (16/12/2026, như VL11 Ch.3 theo góp ý HS): chữ 10,5 pt, trang tràn tự tách, thêm chỗ Ghi chép → mỗi bài không còn 12 trang,
# số trang đầu bài cộng dồn (RUOT_TAP_TRANG_BAI), cuối quyển thêm 2 trang Tổng hợp kiến thức trọng tâm. Nên chạy kèm RUOT_TAP_KIEU=moc.
set -euo pipefail
cd "$(dirname "$0")/../.."
O=scripts/ruot-tap/out
co=(); cur=${BOOK_PAGE_START:-1}; dsb=""
for n in 14 15 16 17 18; do
  so=$((n + 3)); f=$O/ruot-tap-vl12-bai$so.pdf; [ $n = 14 ] && f=$O/ruot-tap-vl12-bai14.pdf
  if [ "${RUOT_TAP_CHU:-}" = to ]; then
    RUOT_TAP_TRANG_BAI=$cur node scripts/ruot-tap/bai$n.mjs | grep -E "dư -[2-9]|dư -[0-9][0-9]|katexErr=[1-9]|→|chữ to|! trang" || true
  else
    node scripts/ruot-tap/bai$n.mjs | grep -E "dư -|katexErr=[1-9]|→" || true
  fi
  co+=("$f"); dsb="$dsb$so:$cur,"
  cur=$((cur + $(pdfinfo "$f" | awk '/^Pages/{print $2}')))
done
if [ "${RUOT_TAP_CHU:-}" = to ]; then
  node scripts/ruot-tap/tong-hop-l12-chuong4.mjs $O/tong-hop-l12-chuong4.pdf $cur "$dsb"
  co+=("$O/tong-hop-l12-chuong4.pdf")
fi
pdfunite "${co[@]}" $O/ruot-tap-vl12-chuong4.pdf
pdfinfo $O/ruot-tap-vl12-chuong4.pdf | grep Pages
pdffonts $O/ruot-tap-vl12-chuong4.pdf | grep -iE "helvetica|lucida|hiragino|arial|symbols" && echo "! CẢNH BÁO: còn font hệ thống" || true
