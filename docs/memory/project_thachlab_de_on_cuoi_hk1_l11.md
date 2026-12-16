---
name: project_thachlab_de_on_cuoi_hk1_l11
description: 6 đề ôn thi cuối HK1 Vật lí 11 (exam 1572–1577) ghép từ ngân hàng câu của đề L11 đã đăng — ĐÃ HIỆN 11/12 16:35 ở mục 58; 7 câu bank lỗi đã sửa
metadata:
  type: project
---
**11/12/2026:** ghép 6 đề "Ôn thi cuối HK1 – Vật lí 11 – Đề 1…6" (exam 1572–1577), mỗi đề 18 TN · 4 ĐS · 6 TLN, 50 phút, `published=false`, đặt đầu `exam_ids` của lesson_item 58 (lesson 118 Kiểm tra cuối HK1). Không tạo mục mới vì `lesson_items.published_at` NOT NULL (mục luôn hiện; ẩn bằng exam Bản nháp).
- Nguồn: `question_bank` grade 11, chương 6–7, `source_exam_id` thuộc đề các mục 27/30/57/58/281; lọc máy (mất công thức, nhắc hình không ảnh, thiếu lời giải, sai dạng) 1993 → 1661; khung P1: Ch1 8 câu (bài 21,22,24,25) + Ch2 10 câu (27,28,30,31,32,34); không trùng giữa 6 đề (difflib > 0,8).
- Soát 2 lần: máy + 4 agent `kiem-code` giải lại 168 câu → thay 17 câu. Sau ghi: 0 dòng `question_bank` mới.
- **11/12 15:27 đã sửa 7 câu lỗi cả bank lẫn đề gốc** (1 giao dịch, tắt trg_exams_sync_bank, sao lưu `bk_sua_9_cau_l11_20261211_bank/_exams`; các đề 0 bài làm nên không cần chấm lại): 1507316→B (đề 870) · 1540953→B + "theo đường thẳng" (892) · 1342691 hỏi "độ lớn gia tốc" 1,18 (896) · 1232320 $a\cos(\pi t)$ (861) · 1505498 năm 1831 (786) · 1514469 thêm "số nguyên dao động toàn phần" (895) · 1243105 bỏ chữ lạc (879). 1224770 (lớp 10) archived trong bank, vẫn nằm trong đề trường 847. 1164928 báo nhầm (lời giải đủ, agent đọc bản cắt 900 ký tự).
- File làm việc ở scratchpad phiên (mất khi dọn): script ghép `ghep.py`, `thay.py`, `insert.sql`.
- **11/12 16:35 đã Hiện cả 6 đề** sau kiểm máy trên bản DB: đúng khung 18/4/6, khớp bản đã soát, 0 lỗi KaTeX (1.417 công thức), 32 ảnh đều 200; thay đề 6 câu 8 (trùng ý "dao động tắt dần" với câu 7) bằng 1507938. Chưa xem giao diện bằng tài khoản HS.
- **16/12/2026 12:11 đã gửi làm Bài tập về nhà** (`ta_homework_assignments`, người giao = thầy, không hạn nộp, ghi chú "Ôn thi cuối học kì I. Làm lần lượt theo số đề."): mỗi HS lớp 10/11/12 nhận các đề CHƯA làm — L10 326 lượt/85 HS, L11 476/102, L12 590/120; `created_at` lùi 1 giây/đề để Đề 1 hiện trước (thẻ Việc hôm nay hiện 2 bài, `my_pending_homework` lấy 5). 307 thông báo chuông `ta_homework_new` (1/HS, trỏ đề chưa làm số nhỏ nhất). Không dùng `class_assessments` vì sẽ gắn nhãn "KT định kỳ". Gỡ: xoá dòng `ta_homework_assignments` có `exam_id` trong 1572–1577/1601–1612 và `created_at` 16/12 05:11 UTC.
- 16/12: thầy chốt hạn chung **20/12/2026 22:00** cho cả 1.392 lượt (`due_at`), 307 thông báo thêm "Hạn 20/12 22:00." ở đầu nội dung.
