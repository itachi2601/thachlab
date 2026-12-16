---
name: project-thachlab-thong-ke-cau-hoi
description: "Thống kê câu hỏi từ bài làm thật (p, D, phân bố phương án) — scripts/thong-ke-cau-hoi.mts, chỉ đọc; 11/12/2026 lần đầu, chờ thầy xem báo cáo trước khi đổi mức độ"
metadata:
  node_type: memory
  type: project
  originSessionId: f23f1912-8a30-4981-809a-2b699f4873eb
  modified: 2026-12-11T05:41:08.953Z
---

Thầy duyệt 11/12/2026 (việc 3 trong đề xuất dùng API cho ngân hàng; việc 1 tiếp theo = soát đáp án toàn ngân hàng bằng Batch API giải mù, ~$15, chưa làm).

**Công cụ:** `npx tsx scripts/thong-ke-cau-hoi.mts [--lam-moi]` (chạy ở tab terminal vì cần mạng) → `scripts/data/thong-ke-cau-hoi/bao-cao.html` + `ket-qua.json` (gitignore). Lần đầu đọc DB ~25 phút, có bộ nhớ đệm `dem-*.json`; chạy lại ~1 phút.
Lượt đầu mỗi HS mỗi đề, bỏ is_test/không phải student, chấm lại theo khoá hiện tại, gộp theo câu ngân hàng (khớp nội dung).

**Kết quả 11/12:** 786 HS, 4.387 lượt, 269 đề, 5.624 câu (1.386 câu ≥30 lượt). Nghi sai khoá 18 · hiểu lầm phổ biến 9 · lệch mức độ 497 (gắn Dễ mà thực Khó 35; gắn TB mà thực Dễ 182) · phân biệt kém 45 · nhiễu không ai chọn 308.

**Bài học:** (1) câu bị sửa SAU khi HS làm (đợt phong cách Bộ 6/12 đổi thứ tự phương án) làm responses cũ lệch → script so với `exam_question_results.is_correct`, khớp <90% thì bỏ (45 lần xuất hiện, 18 đề) — lần đầu chưa có bước này báo nhầm 27 câu "sai khoá". (2) p dưới mức đoán mò nhưng D ≥ 0,2 = hiểu lầm, khoá đúng (đối chiếu tay #1551344, #1551447).

**Còn chờ thầy:** xem báo cáo; quyết có ghi `difficulty` theo p cho câu ≥30 lượt (difficulty_source ≠ 'gv') không. 18 câu nghi sai khoá → Opus giải mù 11/12: 16 câu khoá đúng (cờ do hiểu lầm phổ biến hoặc nhiễu D với n≈50 → đã nâng ngưỡng D âm lên −0,2). 2 câu thầy duyệt sửa 11/12 → `scripts/sua-2-cau-thong-ke.mts` (thử rollback đạt; tab terminal hẹn ghi thật 22h05 11/12, sao lưu `bk_sua_2_cau_20261211_bank/_exams`): #1244351 không phải đề hỏng — đoạn dẫn + Hình 5 dính vào phương án D câu 9 đề 881 → đưa vào `dan` chùm câu 10–12 (+đề 909), bỏ lưu trữ 1244351–53, câu 12 sửa khoá B→C (10π mm/s); #1558421 giữ khoá A, viết lại phương án C cho đúng rõ (không đổi khoá → điểm 49 HS khớp). Kiểm lại sau 22h05: đọc tab terminal (bank_da_doi 6, de_da_doi 4, con_luu_tru 0).
- 2026-12-11 · câu "đề hỏng thiếu hình" thường là đoạn dẫn chùm dính vào phương án câu trước → xem câu liền trước trong đề gốc trước khi ẩn. Bỏ câu khỏi đề đã có bài làm làm lệch chỉ số → chỉ sửa tại chỗ, tránh đổi khoá câu đã có HS làm.
