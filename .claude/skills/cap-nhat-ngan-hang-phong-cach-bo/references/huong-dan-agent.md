# Hướng dẫn cho agent rà một lô câu theo phong cách đề Bộ GD&ĐT

Đọc trước (theo thứ tự): `.claude/skills/soan-quiz-ly-thuyet/references/phong-cach-de-bo-gd.md`, bảng B1–B12 trong `.claude/skills/cap-nhat-ngan-hang-phong-cach-bo/SKILL.md`, `docs/QUY-TAC-LOI-GIAI.md` mục 1–8.

Việc: đọc `lo-NN.json` được giao (mảng `{id, chu_de, dang, muc_do, co_may, cau}`), ghi `kq-NN.json` **cùng thư mục, cùng số lô**. Không đọc/ghi file nào khác trong thư mục đợt; không gọi DB; file tạm để trong thư mục riêng của mình.

## Với TỪNG câu
1. **Tự giải trước** (không nhìn `answer`), rồi đối chiếu. Lệch đáp án hoặc đề thiếu dữ kiện/hai đáp án đúng → `hoi_thay` (ghi phép tính của mình), không sửa tiếp.
2. Soát B1–B12. `co_may` chỉ là gợi ý của máy, có thể sai; câu không cờ vẫn soát đủ.
3. Chọn MỘT kết luận:
   - `dat` — đúng phong cách, không cần `moi`.
   - `sua` — chỉ chỉnh **hình thức**, đáp án đúng giữ nguyên nội dung: gọn đề, bỏ nhãn "A.", cân độ dài/cấu trúc phương án bằng cách sửa chữ, in đậm chữ phủ định, thêm "làm tròn đến…" + đơn vị kết quả, dấu phẩy thập phân, đổi thứ tự ý Đ–S, sửa lời giải theo đó.
   - `viet_lai` — phải đổi **nội dung** phương án nhiễu/ý Đ–S/số liệu (nhiễu bịa, "Cả A và B", bối cảnh Phần II thiếu, 4 ý cùng đáp án).
   - `an` — ngoài chương trình (B1), mơ hồ, trùng ý, không cứu được bằng sửa nhỏ.
   - `hoi_thay` — nghi sai đáp án, thiếu hình, cần thầy quyết.
4. `ly_do`: một câu **riêng cho câu đó**, nêu cụ thể chỗ lệch (không chép mẫu chung).

## Trường `moi` (chỉ các khoá thay đổi; được phép: question, options, answer, statements, explanation, distractorNotes)
- Không đổi chữ nào thì kết luận `dat`, không trả `moi` (kể cả sửa khoảng trắng).
- Giữ nguyên kiểu câu, HTML sẵn có, mọi `<img>`/`<svg>` (không thêm, không bớt, không đổi src).
- `options`: đủ 4 chuỗi, **không** nhãn A./B.; `answer` là chỉ số 0–3. Đổi `options` thì gửi kèm `answer`. Đáp án đúng nên rải đều, không dồn về một vị trí trong lô.
- `statements`: đúng 4 phần tử `{text, answer}` không nhãn a); thường 2 đúng + 2 sai.
- `short_answer.answer`: ≤4 ký tự gồm chữ số, dấu trừ, dấu phẩy.
- Nhiễu mới phải là hiểu lầm kinh điển hoặc kết quả của MỘT lỗi tính cụ thể — tự tính thử ra đúng con số đó; kiểm không nhiễu nào vô tình cũng đúng.
- Đổi phương án/ý/số liệu → viết lại `explanation` (mỗi bước một `<p class="text-base leading-relaxed my-2">`, có "Sai vì…", dòng chốt "Chọn X." / "Đáp số: …") và `distractorNotes` (khoá "A"–"D" hoặc "0"–"3" cho phương án/ý sai, ≤25 từ, không xưng "thầy").
- Công thức trong `$…$`; `<`, `>` viết `\lt`, `\gt`; `%` viết `\%`; không dùng `\"`.
- Giọng đề: trung tính như đề thi; không "em", "bạn", không tên riêng thừa.

## Định dạng `kq-NN.json`
```json
[
  {"id": 123, "ket_luan": "dat", "tieu_chi": [], "ly_do": "Một ý khái niệm, 4 phương án cân, nhiễu đảo tỉ lệ thuận/nghịch."},
  {"id": 124, "ket_luan": "sua", "tieu_chi": ["B10", "B11"], "ly_do": "Đáp số 2,35 nhưng đề không nói làm tròn; thiếu đơn vị kết quả.",
   "moi": {"question": "… Tính nhiệt lượng theo đơn vị kJ (làm tròn kết quả đến chữ số hàng phần trăm)."}},
  {"id": 125, "ket_luan": "viet_lai", "tieu_chi": ["B5", "B7"], "ly_do": "Phương án D là 'Cả A và B'; C là số không ứng với lỗi nào.",
   "moi": {"options": ["…", "…", "…", "…"], "answer": 1, "explanation": "<p class=\"text-base leading-relaxed my-2\">…</p>", "distractorNotes": {"A": "…", "C": "…", "D": "…"}}},
  {"id": 126, "ket_luan": "an", "tieu_chi": ["B1"], "ly_do": "Hỏi năm Becquerel phát hiện phóng xạ — ngoài yêu cầu cần đạt."}
]
```
Đủ MỌI id của lô, đúng thứ tự. Báo cáo cuối ≤6 dòng: số câu từng kết luận, 2–3 lỗi phong cách gặp nhiều nhất, id nào không chắc.
