#!/usr/bin/env bash
# Nhóm C vi_du (3/12/2026): 7 clip tự dựng gắn vào 8 bài lý thuyết — đăng CHỈ mục ly_thuyet
# (cap-nhat-ly-thuyet.sh tự sao lưu). Chạy SAU 22h, trong tab terminal, sau khi thầy duyệt.
#   bash scripts/video-thi-nghiem/dang-nhom-c.sh          # xem thử (dry-run)
#   bash scripts/video-thi-nghiem/dang-nhom-c.sh --yes    # ghi thật
# Có sửa/thêm hộp exp + bản "gọn lý thuyết" của main chưa đăng → cần --cho-phep-khac. Không hẹn giờ trong script.
cd "$(dirname "$0")/../.."
YES="${1:-}"
for p in "l12-noi-nang-dl1 4" "l12-phan-hach-nhiet-hach 17" "l10-luc-can-luc-nang 64" \
         "l10-chuyen-dong-thang-bien-doi-deu 54" "l10-luc-huong-tam 77" "l10-dong-nang-the-nang 70" \
         "l10-co-nang-bao-toan 71" "l11-cuong-do-dong-dien 41"; do
  set -- $p
  echo "===== bai $2 ($1) $(date '+%H:%M:%S')"
  if [ "$YES" = "--yes" ]; then
    bash scripts/cap-nhat-ly-thuyet.sh "content/lesson-samples/$1/bundle.json" "$2" --chi-video --cho-phep-khac --yes || echo "LOI bai $2"
  else
    echo n | bash scripts/cap-nhat-ly-thuyet.sh "content/lesson-samples/$1/bundle.json" "$2" --chi-video --cho-phep-khac
  fi
done
echo "XONG $(date '+%H:%M:%S')"
