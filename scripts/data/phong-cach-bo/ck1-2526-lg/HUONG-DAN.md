# Soạn lời giải cho đề Cuối HK1 2025–2026 (đợt ck1-2526-lg, 11/12/2026)

27 đề kiểm tra cuối HK1 của các trường/sở (lớp 10, 11, 12) đã đăng lên thachlab chỉ có đáp án. Đợt này
soạn LỜI GIẢI (`explanation`) cho từng câu. KHÔNG đổi đề, phương án, đáp án.

## Đầu vào / đầu ra
- `lo-NN.json`: mảng `{ id, question }`. `question` là câu như trong DB: `type` (`multiple_choice` | `true_false` |
  `short_answer`), `question` (HTML, có thể có `<img src="…">`), `options` + `answer` (0–3, A=0) với trắc nghiệm,
  `statements[{text, answer: true|false}]` với đúng/sai, `answer` (chuỗi) với trả lời ngắn.
- Ghi `kq-NN.json` (cùng số NN) — mảng, MỖI câu của lô một phần tử, đúng `id`:
  `{ "id": 123, "ket_luan": "sua", "tieu_chi": ["LG"], "ly_do": "bổ sung lời giải", "moi": { "explanation": "<p …>…</p>…" } }`
- Câu mà đáp án trong DB có vẻ SAI, hoặc đề thiếu dữ kiện/hình nên không giải chắc được:
  `{ "id": 123, "ket_luan": "hoi_thay", "ly_do": "<vì sao, 1–2 câu: tính ra X nhưng đáp án ghi Y>", "moi": { "explanation": "…bản giải theo đáp án đúng theo em…" } }`
  Không bao giờ sửa `answer`/`options`/`statements` — chỉ đưa vào `moi.explanation`.

## Hình
Câu có `<img src="URL">`: tải ảnh về thư mục tạm của em (`curl -s -o /tmp/<id>.png "URL"`, hoặc thư mục scratchpad) rồi dùng
Read để XEM hình trước khi giải; số đọc từ hình phải khớp. Không đoán số trên hình.

## Quy tắc viết (docs/QUY-TAC-LOI-GIAI.md — bắt buộc)
1. Mỗi bước một `<p class="text-base leading-relaxed my-2">…</p>`. Công thức chữ trước, thay số sau (cùng dòng), có đơn vị.
2. Bước đầu nêu ngắn vì sao dùng công thức/định luật nào và điều kiện áp dụng (nửa dòng).
3. Trắc nghiệm: dòng cuối `Chọn X.` đúng với `answer` (A=0…D=3). Câu tính toán: thêm một `<p>` "Sai vì …"/"Không đúng vì …"
   cho ít nhất 2 phương án nhiễu — chỉ nêu lỗi tư duy khi tính thử ra ĐÚNG con số đó; không bịa lỗi, không bịa hằng số.
   Câu lý thuyết: giải thích vì sao đúng + 1–2 phương án nhiễu sai ở đâu.
4. Đúng/Sai: mỗi ý a) b) c) d) MỘT `<p>` riêng, mở đầu "a) Đúng." / "a) Sai." rồi lý do; ý Sai nêu giá trị/phát biểu đúng
   ("… chứ không phải …"). Không `<br>`.
5. Trả lời ngắn: các bước như mục 1, dòng cuối `Đáp số: … đơn vị` khớp `answer` (dấu phẩy thập phân, làm tròn theo đề).
6. `$\Rightarrow$` chỉ cho bước suy ra; không hai ⇒ trong một `<p>`; câu một phép tính không dùng ⇒.
7. Toán trong `$…$` (KaTeX). Trong `$…$`: `<` `>` viết `\lt` `\gt`; `%` viết `\%`; số thập phân kiểu Việt `0{,}5`.
   Không dùng `\"`. Không ký hiệu lạ ngoài KaTeX.
8. Văn ngắn, chỉ dẫn, không xưng "em/bạn/thầy", không "Đề hiểu là…". Lời giải ≥ 80 ký tự chữ.
9. Không chép nguyên văn sách giáo khoa.

## Tự kiểm trước khi ghi
- Tính lại từng số; đáp số khớp `answer` trong DB. Lệch → `hoi_thay`, không ép lời giải ra đáp án sai.
- JSON hợp lệ (`python3 -c "import json;json.load(open('kq-NN.json'))"`), đủ mọi id của lô, không id lạ.
