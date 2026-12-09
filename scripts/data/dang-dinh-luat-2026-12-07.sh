#!/usr/bin/env bash
# Đăng lý thuyết 37 bài đợt "phát biểu định luật chuẩn + điều kiện áp dụng" (7/12/2026).
# Chỉ ghi mục ly_thuyet của từng bài (cap-nhat-ly-thuyet.sh), sao lưu tự động ở scripts/logs/.
# Chạy trên Mac từ checkout chính SAU 22h:  bash scripts/data/dang-dinh-luat-2026-12-07.sh --yes
set -euo pipefail
cd "$(dirname "$0")/../.."
YES="${1:-}"

bash scripts/cap-nhat-ly-thuyet-hang-loat.sh \
  gcpt-bai-4-ecm:219 \
  l10-bao-toan-dong-luong:74 l10-co-nang-bao-toan:71 l10-dinh-luat-1-newton:59 l10-dinh-luat-2-newton:60 \
  l10-dinh-luat-3-newton:61 l10-dong-luong:73 l10-giai-bai-toan-dong-luc-hoc:65 l10-lam-quen-voi-vat-li:46 \
  l10-luc-can-luc-nang:64 l10-luc-ma-sat:63 l10-nang-luong-cong-co-hoc:68 l10-thuc-hanh-dong-luong:75 \
  l10-tong-hop-phan-tich-luc:58 \
  l11-dien-tro-dinh-luat-ohm:42 l11-khai-niem-dien-truong:36 l11-luc-coulomb:35 l11-nang-luong-cong-suat-dien:44 \
  l11-nguon-dien:43 \
  l12-boyle-charles:7 l12-cam-ung-dien-tu:13 l12-luc-tu-cam-ung-tu:11 l12-phong-xa:18 l12-phuong-trinh-trang-thai:8 \
  l12-tu-truong-ngoai-sgk:201 l12-ung-dung-cam-ung-dien-tu:126 \
  l9-co-nang:130 l9-dien-tro-dinh-luat-ohm:89 l9-khuc-xa-anh-sang:83 l9-nang-luong-dong-dien-cong-suat:91 \
  $YES

# HSG KHTN 9 (id theo docs/HSG9-KHUNG.md) — không nằm trong lesson-samples nên gọi từng bài
for pair in cd01-cong-va-cong-suat:161 cd02-dong-nang-the-nang-co-nang:166 cd03-dien-tro-dinh-luat-ohm:159 \
            cd06-khuc-xa-phan-xa-toan-phan:151 cd08-cam-ung-dien-tu:152 cd10-luc:155 cd14-guong-phang-bong-toi:158; do
  echo "════ HSG9 ${pair%%:*} → lesson ${pair##*:} ════"
  bash scripts/cap-nhat-ly-thuyet.sh "content/hsg9/${pair%%:*}/theory.html" "${pair##*:}" $YES
done
echo "── Xong 37 bài. Không đổi CSS → không cần deploy (trừ khi bài có bản tĩnh). ──"
