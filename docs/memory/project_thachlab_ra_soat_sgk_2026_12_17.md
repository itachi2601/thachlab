---
name: project_thachlab_ra_soat_sgk_2026_12_17
description: Rà + sửa 81 bài lý thuyết VL10–12 theo SGK Kết nối tri thức (17/12/2026) — đã đăng DB 17/12 ~13h, còn treo phần ngoài lý thuyết
metadata:
  type: project
---
17/12/2026: đối chiếu 82 bài lý thuyết với SGK KNTT (`docs/ra-soat-sgk-2026-12-17/`), sửa 81 bài (commit từng bài, đã vào main). Lịch đăng 22h05 17/12 (scheduled task `dang-ly-thuyet-ra-soat-sgk-1712`, chỉ mục ly_thuyet bằng cap-nhat-ly-thuyet.sh).

Thầy chốt: sai số dụng cụ thước + đồng hồ hiện số = nửa ĐCNN (SGK); ghi chú "đọc hai đầu thước = 1 ĐCNN"; clip tn-l10-sai-so-02, tn-l10-do-g-01 giữ số cũ, có ô gập giải thích.

Chiều 17/12: đề build_bundle, bản chiếu, ruột tập (L10 b1/18/31, L11 b6/23, b16) và theory-quiz 17/24/25/46/48/56 đã sửa, vào main. Lịch `dang-ly-thuyet-va-quiz-sgk-1712` 22h05 (chạy trong worktree ecstatic-mestorf-a02cc7 — đừng dọn worktree này trước khi chạy): đăng lý thuyết + `scripts/sua-quiz-ly-thuyet-sgk-1712.mts --apply` (18 câu). 6 câu bỏ qua vì DB có lời giải viết lại riêng: 17#4, 24#4, 24#7, 24#8, 24#12, 24#13 (đề 1193, 1200) — đã viết `scripts/sua-quiz-sgk-1712-tay.mts` (5 câu, 24#4 DB đã đúng), chạy cùng lịch 22h05.

**Đã đăng 17/12 ~13h** (thầy bảo đăng ngay, lịch 22h05 đã tắt): lý thuyết 81/81, Kiểm tra nhanh 18 + 5 câu sửa tay (log `scripts/logs/dang-ly-thuyet-sgk-1712*.log`, `sua-quiz-sgk-1712*.log`). Worktree ecstatic-mestorf-a02cc7 hết vai trò, dọn được.

**Còn treo (cũ, một phần đã xử lý chiều 17/12):**
- build_bundle.py đề Kiểm tra nhanh còn số cũ: l10-thuc-hanh-do-g (0,2 %/1,4 %), l10-luc-ma-sat (55 kg/220 N/0,35 trùng SGK), l10-lam-quen (câu 4 "lí thuyết" → "mô hình", theory_subtitle), l12-phan-hach (10^8–10^9 K), l12-phuong-trinh-trang-thai (Gay-Lussac).
- tren-lop / ruột tập lệch: l10-luc-ma-sat (cầu trượt 2,0 m), l12-phan-hach (10^8–10^9), l12-hat-nhan (8 000), l10-lam-quen (ô 2·1, 2·2), l11-tat-dan (ô 4·1 "không có chu kì"), l10-nang-luong-cong-co-hoc.
- Clip còn kí hiệu cũ: tn-l11-conangdddh-01/02 (Et/Ed), tn-l12-noinang-02 (c = 4 180).
- l12-an-toan-phong-xa: SGK dùng H cho độ phóng xạ, bài dùng H cho liều — thầy quyết.
- Nguồn đề TN 2026 (mã 0211) ở l12-tu-truong-ngoai-sgk, l12-luc-tu chưa đối chiếu.
- SGK L12 Bài 7, 13, 20, 25 (bài tập chương) chưa có bài web.
- build_figs.py nhiều bài ghi đè content/thi-nghiem/*.json (mất video) — nên sửa script.
