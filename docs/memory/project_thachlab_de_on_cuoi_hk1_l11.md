---
name: project_thachlab_de_on_cuoi_hk1_l11
description: 6 đề ôn thi cuối HK1 Vật lí 11 (exam 1572–1577) ghép từ ngân hàng câu của đề L11 đã đăng — Bản nháp ở mục 58, chờ thầy xem rồi Hiện; còn 8 câu ngân hàng có lỗi chưa sửa
metadata:
  type: project
---
**11/12/2026:** ghép 6 đề "Ôn thi cuối HK1 – Vật lí 11 – Đề 1…6" (exam 1572–1577), mỗi đề 18 TN · 4 ĐS · 6 TLN, 50 phút, `published=false`, đặt đầu `exam_ids` của lesson_item 58 (lesson 118 Kiểm tra cuối HK1). Không tạo mục mới vì `lesson_items.published_at` NOT NULL (mục luôn hiện; ẩn bằng exam Bản nháp).
- Nguồn: `question_bank` grade 11, chương 6–7, `source_exam_id` thuộc đề các mục 27/30/57/58/281; lọc máy (mất công thức, nhắc hình không ảnh, thiếu lời giải, sai dạng) 1993 → 1661; khung P1: Ch1 8 câu (bài 21,22,24,25) + Ch2 10 câu (27,28,30,31,32,34); không trùng giữa 6 đề (difflib > 0,8).
- Soát 2 lần: máy + 4 agent `kiem-code` giải lại 168 câu → thay 17 câu. Sau ghi: 0 dòng `question_bank` mới.
- **Câu ngân hàng có lỗi thật (đã loại khỏi đề, CHƯA sửa trong bank/đề gốc):** 1507316 (đáp án lưu C, đúng B — SĐT ngang, truyền trong chân không) · 1540953 (lưu D, lời giải chọn B) · 1342691 (TLN mất dấu: −1,18) · 1232320 (mất hệ số "acos t") · 1505498 (năm sập cầu Broughton 1831 ghi 1983) · 1514469 (thiếu "đúng 4 chu kì") · 1164928 (lời giải cụt) · 1243105 (lạc "III. TỰ LUẬN") · 1224770 (lớp 10 lẫn vào ch.1 L11). Sửa phải qua SQL giao dịch sửa cả bank lẫn `exams.questions` (AGENTS.md).
- File làm việc ở scratchpad phiên (mất khi dọn): script ghép `ghep.py`, `thay.py`, `insert.sql`.
