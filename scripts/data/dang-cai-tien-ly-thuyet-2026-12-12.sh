#!/usr/bin/env bash
# Đăng lý thuyết 116 bài của đợt "Kế hoạch cải tiến bài lý thuyết" (12/12/2026, nhánh claude/project-thread-kixajg).
# Chỉ ghi mục ly_thuyet của từng bài (cap-nhat-ly-thuyet.sh tự dry-run, sao lưu ở scripts/logs/,
# báo lỗi nếu mục khác của bài bị đổi). HSG9 cd06, cd14 đăng trước (dạy 26/12).
# Gồm cả lượt đổi ví dụ trượt băng → tình huống gần gũi ở 23 bài L10 (chỉ lý thuyết; câu Luyện tập chưa đổi).
# Chạy trên Mac từ checkout chính, SAU 22h:  bash scripts/data/dang-cai-tien-ly-thuyet-2026-12-12.sh --yes
set -euo pipefail
cd "$(dirname "$0")/../.."
YES="${1:-}"

# HSG KHTN 9 — không nằm trong lesson-samples nên gọi từng bài
for pair in \
  cd06-khuc-xa-phan-xa-toan-phan:151 cd14-guong-phang-bong-toi:158 cd00-ky-nang-nen:160 \
  cd01-cong-va-cong-suat:161 cd02-dong-nang-the-nang-co-nang:166 cd03-dien-tro-dinh-luat-ohm:159 \
  cd04-mach-noi-tiep-song-song:157 cd05-cong-suat-dien-joule-lenz:165 cd07-thau-kinh-kinh-lup:156 \
  cd08-cam-ung-dien-tu:152 cd09-nang-luong-cuoc-song:163 cd10-luc:155 cd11-co-hoc-chat-luu:154 \
  cd12-nhiet-hoc:153 cd13-chuyen-dong-va-do-thi:162 cd15-am-thanh:150 cd16-truyen-nhiet-no-vi-nhiet:164 \
  cd17-thien-van:178 \
  ; do
  echo "════ HSG9 ${pair%%:*} → lesson ${pair##*:} ════"
  bash scripts/cap-nhat-ly-thuyet.sh "content/hsg9/${pair%%:*}/theory.html" "${pair##*:}" $YES
done

bash scripts/cap-nhat-ly-thuyet-hang-loat.sh \
  l10-an-toan-phong-thuc-hanh:47 l10-bao-toan-dong-luong:74 l10-bien-dang-vat-ran:78 \
  l10-chuyen-dong-bien-doi-gia-toc:53 l10-chuyen-dong-nem:57 l10-chuyen-dong-thang-bien-doi-deu:54 \
  l10-chuyen-dong-tron-deu:76 l10-co-nang-bao-toan:71 l10-cong-suat:69 l10-dinh-luat-1-newton:59 \
  l10-dinh-luat-3-newton:61 l10-do-dich-chuyen-quang-duong:49 l10-do-thi-dich-chuyen-thoi-gian:52 \
  l10-dong-luong:73 l10-dong-nang-the-nang:70 l10-giai-bai-toan-dong-luc-hoc:65 l10-hieu-suat:72 \
  l10-khoi-luong-rieng-ap-suat:79 l10-lam-quen-voi-vat-li:46 l10-luc-can-luc-nang:64 l10-luc-huong-tam:77 \
  l10-luc-ma-sat:63 l10-moment-luc:66 l10-nang-luong-cong-co-hoc:68 l10-su-roi-tu-do:55 l10-thuc-hanh-do-g:56 \
  l10-thuc-hanh-do-toc-do:51 l10-thuc-hanh-dong-luong:75 l10-thuc-hanh-sai-so:48 l10-thuc-hanh-tong-hop-luc:67 \
  l10-toc-do-van-toc:50 l10-tong-hop-phan-tich-luc:58 l10-trong-luc-luc-cang:62 l11-bai-tap-dao-dong:23 \
  l11-bai-tap-nang-luong-dao-dong:26 l11-bai-tap-song:33 l11-co-nang-dao-dong:24 l11-cuong-do-dong-dien:41 \
  l11-dao-dong-dieu-hoa:20 l11-dien-the:39 l11-dien-tro-dinh-luat-ohm:42 l11-dien-truong-deu:37 \
  l11-giao-thoa-song:31 l11-khai-niem-dien-truong:36 l11-luc-coulomb:35 l11-mo-ta-dao-dong:21 \
  l11-mo-ta-song:27 l11-nang-luong-cong-suat-dien:44 l11-nguon-dien:43 l11-song-dien-tu:30 l11-song-dung:32 \
  l11-song-ngang-song-doc:28 l11-tat-dan-cuong-buc:25 l11-the-nang-dien:38 l11-thuc-hanh-do-sdd-pin:45 \
  l11-thuc-hanh-do-tan-so-am:29 l11-thuc-hanh-do-toc-do-am:34 l11-tu-dien:40 l11-van-toc-gia-toc:22 \
  l12-an-toan-phong-xa:19 l12-ap-suat-dong-nang:9 l12-boyle-charles:7 l12-cam-ung-dien-tu:13 \
  l12-dien-tu-truong-song-dien-tu:127 l12-dong-dien-xoay-chieu:14 l12-hat-nhan-mo-hinh-nguyen-tu:15 \
  l12-khai-niem-tu-truong:10 l12-luc-tu-cam-ung-tu:11 l12-may-phat-dien-bien-ap:125 l12-nang-luong-lien-ket:16 \
  l12-noi-nang-dl1:4 l12-phan-hach-nhiet-hach:17 l12-phong-xa:18 l12-phuong-trinh-trang-thai:8 \
  l12-su-chuyen-the:2 l12-thang-nhiet-do:3 l12-thuc-hanh-cam-ung-tu:12 l12-thuc-hanh-nhiet:5 \
  l12-thuyet-dong-hoc-phan-tu:6 l12-tu-truong-ngoai-sgk:201 l12-ung-dung-cam-ung-dien-tu:126 \
  l9-cam-ung-dien-tu:92 l9-co-nang:130 l9-cong-cong-suat:131 l9-dien-tro-dinh-luat-ohm:89 \
  l9-doan-mach-noi-tiep-song-song:90 l9-dong-nang-the-nang:129 l9-khuc-xa-anh-sang:83 \
  l9-kinh-lup-bai-tap-thau-kinh:88 l9-lang-kinh-tan-sac:85 l9-mo-dau-dung-cu-thuyet-trinh:128 \
  l9-nang-luong-dong-dien-cong-suat:91 l9-nang-luong-tai-tao:95 l9-phan-xa-toan-phan:84 \
  l9-tac-dung-dong-dien-xoay-chieu:93 l9-thau-kinh:86 l9-thuc-hanh-tieu-cu:87 l9-vong-nang-luong-hoa-thach:94 \
  $YES

echo "── Xong 116 bài lý thuyết. Trang dạy trên lớp (public/dev/tren-lop) đổi 7 bài → cần deploy code một lần. ──"
