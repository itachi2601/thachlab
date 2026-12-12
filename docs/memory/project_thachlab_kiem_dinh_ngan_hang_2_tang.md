---
name: project_thachlab_kiem_dinh_ngan_hang_2_tang
description: Kiểm định ngân hàng VL 2 tầng (Haiku→Opus Batch) 12/12/2026 — 231 câu nghi sai đáp án chờ thầy duyệt
metadata:
  type: project
---
Ngày 12/12/2026, bàn giao từ BAN_GIAO.md: kiểm định 29.126 câu `question_bank` vat-ly bằng `scripts/kiem-dinh-ngan-hang.mts`. Script chỉ đọc DB; kết quả lưu ở `scripts/data/kiem-dinh/` (gitignore, chỉ có trên Mac): `ket-qua.json` và `bao-cao.md`.

- Tầng 1 (Haiku 5.5 batch): 29.066 câu có kết quả, tốn 9,62 USD. Có 60 câu lỗi API, cả 60 đều chứa ảnh, nghi do link ảnh chết. Haiku chấm khắt: 47% câu bị gắn cờ, phần lớn vì lỗi hình thức.
- Tầng 2 (Opus 5.5 batch, mức A: câu nghi sai đáp án hoặc điểm ≤ 6): 4.027 câu, tốn 68,89 USD (khoảng 0,017 USD/câu). Trong 527 câu Haiku nói sai đáp án, Opus chỉ xác nhận 206. Tổng số câu nghi sai đáp án sau tầng 2 là 231.
- Tổng chi phí 78,59 USD. Credit API hết hạn 22/12 (xem [[feedback_khong_dot_credit_api]]).
- Việc treo:
  - Thầy duyệt 231 câu nghi sai đáp án trong `bao-cao.md`.
  - Rà 60 câu ảnh lỗi.
  - Có thể chạy mức B (thêm câu điểm 7, `tang2 --muc=B`).
  - Sửa thật phải theo quy trình sửa hàng loạt câu trong AGENTS.md: sửa cả `question_bank` lẫn `exams`, có trigger. Đáp án do AI đề xuất không được ghi thẳng.

**Rút kinh nghiệm**
- 2026-12-12 · Haiku gắn cờ "sai đáp án" sai khoảng 60% (321/527) → luôn cho tầng mạnh xác nhận trước khi đưa thầy duyệt; đừng báo số của tầng rẻ là số lỗi thật.
- 2026-12-12 · Ước tính chi phí Opus trước khi chạy cao gấp khoảng 2 lần thực tế → chạy thử 3 câu (`--thu=3`) để đo rồi mới báo số.
- 2026-12-12 · Vòng chờ `pgrep -f "<tên script>"` khớp chính lệnh chờ nên không bao giờ thoát → dùng mẫu `[k]iem-dinh`.
