#!/usr/bin/env bash
# Đăng đợt sửa chỗ lệch ruột tập in ↔ bài trên web (rà 19/12/2026, thầy duyệt "làm theo đề xuất"; nhánh claude/project-thread-07mj89).
#   1. Lý thuyết 81 bài L10–12 (chỉ mục ly_thuyet): gỡ mã ô "Tập trang·ô" cũ, bỏ ví dụ/clip trượt băng (L10 B4, 7, 15, 16, 29, 31),
#      sửa số/bẫy/bảng ở L10 B5, B22, L11 B3, B10, L12 năng lượng liên kết, thuyết động học phân tử, an toàn phóng xạ.
#   2. Bài tập mẫu 5 bài: 46, 51, 24, 16, 19 (publish-bai-tap-mau, chỉ cột questions của mục bai_tap_mau).
#   3. Tiêu đề bài VL12 theo SGK: KHÔNG trong script này — chạy tay scripts/data/doi-tieu-de-bai-vl12-theo-sgk-2026-12-19.sql (đọc đầu file).
# Chạy trên Mac từ checkout chính sau khi nhánh đã vào main, SAU 22h:  bash scripts/data/dang-sua-lech-ruot-tap-2026-12-19.sh --yes
# Xong: bash scripts/deploy.sh một lần. Ruột tập PDF: dựng lại các quyển tóm tắt (dung-tom-tat.sh) rồi xem trang 3 các bài có thêm Bài toán mẫu.
set -euo pipefail
cd "$(dirname "$0")/../.."
YES="${1:-}"

bash scripts/cap-nhat-ly-thuyet-hang-loat.sh \
  l10-an-toan-phong-thuc-hanh:47 \
  l10-bao-toan-dong-luong:74 \
  l10-bien-dang-vat-ran:78 \
  l10-chuyen-dong-bien-doi-gia-toc:53 \
  l10-chuyen-dong-nem:57 \
  l10-chuyen-dong-thang-bien-doi-deu:54 \
  l10-chuyen-dong-tron-deu:76 \
  l10-co-nang-bao-toan:71 \
  l10-cong-suat:69 \
  l10-dinh-luat-1-newton:59 \
  l10-dinh-luat-2-newton:60 \
  l10-dinh-luat-3-newton:61 \
  l10-do-dich-chuyen-quang-duong:49 \
  l10-do-thi-dich-chuyen-thoi-gian:52 \
  l10-dong-luong:73 \
  l10-dong-nang-the-nang:70 \
  l10-giai-bai-toan-dong-luc-hoc:65 \
  l10-hieu-suat:72 \
  l10-khoi-luong-rieng-ap-suat:79 \
  l10-lam-quen-voi-vat-li:46 \
  l10-luc-can-luc-nang:64 \
  l10-luc-huong-tam:77 \
  l10-luc-ma-sat:63 \
  l10-moment-luc:66 \
  l10-nang-luong-cong-co-hoc:68 \
  l10-su-roi-tu-do:55 \
  l10-thuc-hanh-do-g:56 \
  l10-thuc-hanh-do-toc-do:51 \
  l10-thuc-hanh-dong-luong:75 \
  l10-thuc-hanh-sai-so:48 \
  l10-thuc-hanh-tong-hop-luc:67 \
  l10-toc-do-van-toc:50 \
  l10-tong-hop-phan-tich-luc:58 \
  l10-trong-luc-luc-cang:62 \
  l11-bai-tap-dao-dong:23 \
  l11-bai-tap-nang-luong-dao-dong:26 \
  l11-bai-tap-song:33 \
  l11-co-nang-dao-dong:24 \
  l11-cuong-do-dong-dien:41 \
  l11-dao-dong-dieu-hoa:20 \
  l11-dien-the:39 \
  l11-dien-tro-dinh-luat-ohm:42 \
  l11-dien-truong-deu:37 \
  l11-giao-thoa-song:31 \
  l11-khai-niem-dien-truong:36 \
  l11-luc-coulomb:35 \
  l11-mo-ta-dao-dong:21 \
  l11-mo-ta-song:27 \
  l11-nang-luong-cong-suat-dien:44 \
  l11-nguon-dien:43 \
  l11-song-dien-tu:30 \
  l11-song-dung:32 \
  l11-song-ngang-song-doc:28 \
  l11-tat-dan-cuong-buc:25 \
  l11-the-nang-dien:38 \
  l11-thuc-hanh-do-sdd-pin:45 \
  l11-thuc-hanh-do-tan-so-am:29 \
  l11-thuc-hanh-do-toc-do-am:34 \
  l11-tu-dien:40 \
  l11-van-toc-gia-toc:22 \
  l12-an-toan-phong-xa:19 \
  l12-ap-suat-dong-nang:9 \
  l12-boyle-charles:7 \
  l12-cam-ung-dien-tu:13 \
  l12-dien-tu-truong-song-dien-tu:127 \
  l12-dong-dien-xoay-chieu:14 \
  l12-hat-nhan-mo-hinh-nguyen-tu:15 \
  l12-khai-niem-tu-truong:10 \
  l12-luc-tu-cam-ung-tu:11 \
  l12-may-phat-dien-bien-ap:125 \
  l12-nang-luong-lien-ket:16 \
  l12-noi-nang-dl1:4 \
  l12-phan-hach-nhiet-hach:17 \
  l12-phong-xa:18 \
  l12-phuong-trinh-trang-thai:8 \
  l12-su-chuyen-the:2 \
  l12-thang-nhiet-do:3 \
  l12-thuc-hanh-cam-ung-tu:12 \
  l12-thuc-hanh-nhiet:5 \
  l12-thuyet-dong-hoc-phan-tu:6 \
  l12-ung-dung-cam-ung-dien-tu:126 \
  $YES

for id in 46 51 24 16 19; do
  echo "════ Bài tập mẫu lesson $id ════"
  npx tsx scripts/publish-bai-tap-mau.mts --lesson "$id" $YES
done
