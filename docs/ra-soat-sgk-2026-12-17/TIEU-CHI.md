# Nhiệm vụ: đối chiếu bài lý thuyết web thachlab với SGK Vật lí (bộ Kết nối tri thức với cuộc sống)

Thư mục gốc: /private/tmp/claude-501/s/280113969911/scratchpad/sgk
- SGK đã OCR, tách theo bài: bai10/baiNN.txt, bai11/…, bai12/… (NN = số bài SGK). Một vài bài bị dính vào file bài trước
  (lớp 11: bài 2 trong bai01, bài 4 trong bai03, bài 11 trong bai10, bài 16 trong bai15; lớp 12: bài 4 trong bai03, bài 6 trong bai05, bài 14 trong bai13, bài 23 trong bai22) — đọc cả file đó.
- OCR có lỗi dấu và công thức thường vỡ (chỉ số, phân số, kí hiệu Hy Lạp). Gặp công thức/số liệu SGK nghi ngờ thì xem ảnh trang gốc p10/p-NNN.png (hay p11/, p12/; tìm số trang bằng dòng "=== pXX/p-NNN.png" trong XX.ocr.txt). Chỉ mở ảnh khi thật cần, tối đa ~10 ảnh.
- Bài web (đã bỏ thẻ HTML, hình thay bằng [HÌNH]): web/<slug>.txt. Nguồn thật để trích vị trí: content/lesson-samples/<slug>/theory.src.html trong repo /Users/MAC/Projects/thachlab/.claude/worktrees/ecstatic-mestorf-a02cc7 (dùng grep -n để lấy số dòng; KHÔNG sửa file nào trong repo).

## Tiêu chí "phù hợp SGK" — soát mỗi cặp bài web ↔ bài SGK
1. **Thiếu nội dung SGK**: định nghĩa, định luật, công thức, kết luận, thí nghiệm/hoạt động trọng tâm SGK có mà web không có (hoặc chỉ thoáng qua).
2. **Lệch / mâu thuẫn**: định nghĩa, phát biểu định luật, công thức, quy ước dấu, kí hiệu đại lượng, đơn vị, tên thuật ngữ khác SGK (vd SGK dùng "độ dịch chuyển d", "moment lực", "thế năng điện", "điện thế"…). Ghi rõ SGK viết gì, web viết gì. Phân biệt khác chữ nhưng tương đương (ghi mức "nhẹ") với khác bản chất.
3. **Sai kiến thức** trên web (độc lập với SGK) — tự tính lại số liệu ví dụ nếu nghi ngờ.
4. **Vượt chương trình SGK**: nội dung web có mà SGK không có (không nhất thiết sai) — chỉ liệt kê ngắn, nêu có nên ghi nhãn "mở rộng" không.
5. **Chép nguyên văn SGK**: đoạn web trùng gần nguyên văn SGK ≥2 câu liền (bản quyền) — trích ngắn ≤15 từ để chỉ chỗ.
6. **Bài SGK không có bài web tương ứng** và **bài web không khớp bài SGK nào**.

Bỏ qua: cách trình bày, giọng văn, thứ tự mục, hình vẽ, quiz đố vui (trừ khi đáp án quiz sai kiến thức).

## Đầu ra
Ghi file bao-cao/<NHOM>.md theo mẫu:
```
# <NHOM> — <phạm vi>
## Bảng ghép
| Bài SGK | Bài web | Mức phù hợp (Đạt / Cần bổ sung / Cần sửa) |
## Chi tiết từng bài (chỉ bài có vấn đề)
### <slug> ↔ SGK Bài N
- [Cần sửa|Thiếu|Lệch nhẹ|Mở rộng|Chép] mô tả · SGK: "…" (trang ảnh p-NNN nếu có) · Web: theory.src.html:<dòng> "…" · Đề xuất sửa
```
Chỉ ghi điều đã kiểm thật; nghi ngờ do OCR mà không xác minh được bằng ảnh thì ghi "(chưa chắc — OCR)". Không bịa.
Trả lời cuối (≤15 dòng): số bài Đạt/Cần bổ sung/Cần sửa, 3–5 lỗi nặng nhất (slug + một dòng).
