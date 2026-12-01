#!/usr/bin/env bash
# Dựng cả quyển ruột tập VL11 Chương 3 Điện trường (bài 16–21, lesson 35–40, 72 trang, đánh số liền mạch)
# → scripts/ruot-tap/out/ruot-tap-vl11-chuong3.pdf
# Mỗi bài: scripts/ruot-tap/l11-bai<N>.mjs (khung.mjs với lop:11, baiDau:16, tuongTu → bố cục bài 14) + hinh-l11-bai<N>.mjs.
# Bài nào chưa có file thì bỏ qua (các phiên song song gộp dần vào main).
set -euo pipefail
cd "$(dirname "$0")/../.."
# RUOT_TAP_CHU=to (1/12/2026, góp ý HS Tập 3): chữ 10,5 pt, mỗi bài dài ra (không còn 12 trang) → số trang đầu bài cộng dồn
# (RUOT_TAP_TRANG_BAI), cuối quyển thêm trang Tổng hợp kiến thức trọng tâm. Nên chạy kèm RUOT_TAP_KIEU=moc.
co=(); cur=${BOOK_PAGE_START:-1}; dsb=""
for n in 16 17 18 19 20 21; do
  f=scripts/ruot-tap/l11-bai$n.mjs
  if [ ! -f "$f" ]; then echo "· bài $n: chưa có $f — bỏ qua"; continue; fi
  RUOT_TAP_TRANG_BAI=$cur node "$f" | grep -E "dư -[2-9]|dư -[0-9][0-9]|katexErr=[1-9]|→|chữ to|! trang" || true
  co+=("scripts/ruot-tap/out/ruot-tap-vl11-bai$n.pdf"); dsb="$dsb$n:$cur,"
  cur=$((cur + $(pdfinfo scripts/ruot-tap/out/ruot-tap-vl11-bai$n.pdf | awk '/^Pages/{print $2}')))
done
if [ "${RUOT_TAP_CHU:-}" = to ]; then
  node scripts/ruot-tap/tong-hop-l11-chuong3.mjs scripts/ruot-tap/out/tong-hop-l11-chuong3.pdf $cur "$dsb"
  co+=("scripts/ruot-tap/out/tong-hop-l11-chuong3.pdf")
fi
[ ${#co[@]} -ge 2 ] || { echo "cần ≥ 2 bài để ghép quyển"; exit 0; }
pdfunite "${co[@]}" scripts/ruot-tap/out/ruot-tap-vl11-chuong3.pdf
pdfinfo scripts/ruot-tap/out/ruot-tap-vl11-chuong3.pdf | grep Pages
pdffonts scripts/ruot-tap/out/ruot-tap-vl11-chuong3.pdf | grep -iE "helvetica|lucida|hiragino|arial" && echo "! CẢNH BÁO: còn font hệ thống" || true
