---
name: project_thachlab_de_on_cuoi_hk1_l10_l12
description: 12 đề ôn cuối HK1 (L12 exam 1601–1606, L10 1607–1612) ghép từ câu các đề Cuối HK1 2025–2026 mới đăng — Bản nháp, chờ thầy xem rồi Hiện
metadata:
  type: project
---
**12/12/2026:** thầy yêu cầu bộ đề ôn cuối HK1 L12 + L10 "lấy từ các đề mới được cập nhật cho sát cách ra đề hiện tại". Làm như L11 ([[project_thachlab_de_on_cuoi_hk1_l11]]): 6 đề/lớp, 18 TN · 4 ĐS · 6 TLN, 50 phút, `published=false`, đặt đầu `exam_ids`.
- **L12** "Ôn thi cuối HK1 – Vật lí 12 – Đề 1…6" = exam **1601–1606**, mục 61 (lesson 121). Phạm vi Ch.1 Vật lí nhiệt (bài 2–5) + Ch.2 Khí lí tưởng (6–9). Khung TN 9+9; ĐS 2+2 và TLN 3+3 nhưng Ch.1 thiếu câu ĐS nên 3 đề lấy ĐS Ch.2 bù (Ch.1 chỉ 9 câu ĐS đạt).
- **L10** "Ôn thi cuối HK1 – Vật lí 10 – Đề 1…6" = exam **1607–1612**, mục 54 (lesson 114). Thầy chốt phạm vi **hết Ch.3 Động lực học** (bài 46–67). Khung TN 2/8/8 (Ch.1/2/3), ĐS 2+2, TLN 3+3 (Ch.2/3).
- Nguồn ưu tiên: 18 đề Cuối HK1 2025–2026 (L10 1431–1434, 1489–1493; L12 1438–1441, 1500–1504; đã có lời giải + sửa đáp án 11/12) → đề nhanh của thầy → (L10) bù bằng đề Cuối HK1 2024–2025 cùng cấu trúc 3 phần. L12: 334/336 câu từ 2025–26; L10: 132/168 từ 2025–26, 33 từ 2024–25, 3 đề nhanh. Lưu ý HS có thể đã làm các đề gốc (lặp câu là chủ ý cho ôn).
- Lọc máy (thiếu lời giải, phụ thuộc câu trước, nhắc hình không ảnh, sai dạng, đáp số lạ) → 6 agent `kiem-code` giải lại 524 câu + xếp bài (câu 2025–26 trong bank không có topic): 509 đạt, 14 nghi, 1 lỗi → bỏ hết nghi/lỗi; khử trùng difflib > 0,8.
- Ghi bằng SQL giao dịch tắt `trg_exams_sync_bank` (câu lấy thẳng `question_bank.question` theo id). Kiểm sau ghi: bank vẫn 37.661 dòng, trigger bật lại, 2.260 công thức 0 lỗi KaTeX, 62 ảnh đều 200. Chưa xem giao diện bằng tài khoản HS.
- Câu nghi đáng sửa trong bank (chưa sửa): 1567005 lẫn "THE END" + lời dặn coi thi; 1577781 mất số mũ "105 Pa"; 1573486 phương án B hỏng "a 0"; 1573755 lời giải đọc hình mâu thuẫn (60 vs 65 °C); 680917 thiếu gia tốc phanh.
- Rút kinh nghiệm: (1) câu trong bank từ đề CK1 2025–26 có `grade=''`, `topic_id` null → lọc theo `source_exam_id`, để agent xếp bài luôn trong lượt giải lại; (2) `exams.question_count`, `type_counts` là cột tự sinh — INSERT bỏ hai cột này; (3) ghép bằng `unnest(array[id…]) with ordinality` + `jsonb_agg(question order by o)` thì file SQL chỉ vài KB, khỏi lo trần 0,8 MB; (4) L12 Ch.1 rất ít câu Đúng/Sai trong đề thật → khung phải cho bù từ Ch.2.
