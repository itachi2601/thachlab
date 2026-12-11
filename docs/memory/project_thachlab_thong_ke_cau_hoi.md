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

**Còn chờ thầy:** xem báo cáo; quyết có ghi `difficulty` theo p cho câu ≥30 lượt (difficulty_source ≠ 'gv') không. 18 câu nghi sai khoá → Opus giải mù 11/12: 16 câu khoá đúng (cờ do hiểu lầm phổ biến hoặc nhiễu D với n≈50 → đã nâng ngưỡng D âm lên −0,2). 2 câu chờ thầy: #1244351 (đề 909: thiếu hình, chỉ còn "Biên độ của sóng là" — audit 10/2026 đã ghi de_hong) → ẩn/bỏ khỏi đề; #1558421 (đàn guitar điện: khoá A vì "nam châm điện", Opus cho C cũng sai → hai phương án sai, sửa chữ A thành "nam châm" và đổi khoá C).
