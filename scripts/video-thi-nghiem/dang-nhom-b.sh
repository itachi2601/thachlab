#!/usr/bin/env bash
# Nhóm B vi_du (3/12/2026): 18 clip tự dựng (23 tn-id) gắn vào 21 bài lý thuyết — đăng CHỈ mục ly_thuyet
# (cap-nhat-ly-thuyet.sh tự sao lưu). Chạy SAU 22h, trong tab terminal, sau khi thầy duyệt.
#   bash scripts/video-thi-nghiem/dang-nhom-b.sh          # xem thử (dry-run)
#   bash scripts/video-thi-nghiem/dang-nhom-b.sh --yes    # ghi thật
# Có sửa/thêm hộp exp + bản "gọn lý thuyết" của main chưa đăng → cần --cho-phep-khac. Không hẹn giờ trong script.
cd "$(dirname "$0")/../.."
YES="${1:-}"
for p in "l12-ap-suat-dong-nang 9" "l12-may-phat-dien-bien-ap 125" "l12-dien-tu-truong-song-dien-tu 127" \
         "l11-giao-thoa-song 31" "l11-luc-coulomb 35" "l11-khai-niem-dien-truong 36" \
         "l11-nang-luong-cong-suat-dien 44" "l11-thuc-hanh-do-sdd-pin 45" \
         "l9-kinh-lup-bai-tap-thau-kinh 88" "l9-nang-luong-dong-dien-cong-suat 91" \
         "l10-do-dich-chuyen-quang-duong 49" "l10-toc-do-van-toc 50" "l10-do-thi-dich-chuyen-thoi-gian 52" \
         "l10-tong-hop-phan-tich-luc 58" "l10-dinh-luat-3-newton 61" "l10-moment-luc 66" \
         "l10-thuc-hanh-tong-hop-luc 67" "l10-dong-luong 73" "l10-bao-toan-dong-luong 74" \
         "l10-chuyen-dong-tron-deu 76" "l10-bien-dang-vat-ran 78"; do
  set -- $p
  echo "===== bai $2 ($1) $(date '+%H:%M:%S')"
  if [ "$YES" = "--yes" ]; then
    bash scripts/cap-nhat-ly-thuyet.sh "content/lesson-samples/$1/bundle.json" "$2" --chi-video --cho-phep-khac --yes || echo "LOI bai $2"
  else
    echo n | bash scripts/cap-nhat-ly-thuyet.sh "content/lesson-samples/$1/bundle.json" "$2" --chi-video --cho-phep-khac
  fi
done
echo "XONG $(date '+%H:%M:%S')"
